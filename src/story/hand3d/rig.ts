import * as THREE from 'three';

// Posing for the WebXR "generic hand" model. Its skeleton is flat: every
// joint is a sibling under the armature and carries its own pose in hand
// space (WebXR convention: -Z runs along the bone toward the fingertip,
// +Y points out of the back of the hand, +X is the flexion axis).
// We rebuild a joint hierarchy from the rest pose and drive it with
// forward kinematics, so flexing a knuckle carries everything past it.
//
// Both the finger grip and the thumb are solved with a small
// Levenberg-Marquardt solver over the joint angles. Besides reaching their
// target, the solvers keep spheres placed along each digit outside the
// phone, so no part of the hand can sink into the device.

type Chain = { names: string[]; offset: THREE.Vector3[]; rel: THREE.Quaternion[] };
/** A sphere fixed to joint k of a chain (point in that joint's frame), radius in world metres. */
type Probe = { k: number; at: THREE.Vector3; r: number };

const FINGERS = ['index-finger', 'middle-finger', 'ring-finger', 'pinky-finger'] as const;
export type Finger = (typeof FINGERS)[number];

/** Signed distance in world metres from a point to the phone (negative inside). */
export type Collider = (p: THREE.Vector3) => number;

const X = new THREE.Vector3(1, 0, 0);
const Y = new THREE.Vector3(0, 1, 0);
const Z = new THREE.Vector3(0, 0, 1);

const qx = (a: number, out = new THREE.Quaternion()) => out.setFromAxisAngle(X, a);
const qy = (a: number, out = new THREE.Quaternion()) => out.setFromAxisAngle(Y, a);
const qz = (a: number, out = new THREE.Quaternion()) => out.setFromAxisAngle(Z, a);

// Thumb parameters: [CMC flexion, CMC abduction, MCP flexion, IP flexion].
const THUMB_LO = [-0.9, -0.9, -1.3, -1.5];
const THUMB_HI = [0.9, 0.9, 0.3, 0.35];
const THUMB_RELAXED = [0, 0, -0.3, -0.2];
// Opposition: a real thumb rolls about its own axis to put the pad on the glass.
const ROLL_CMC = 1.2;
const ROLL_MCP = 0.35;

// Finger parameters: [MCP abduction, MCP flexion, PIP flexion, DIP flexion].
const FINGER_LO = [-0.15, -1.3, -1.9, -1.4];
const FINGER_HI = [0.15, 0.3, 0, 0];
const FINGER_START = [0, -0.3, -1.1, -0.7];
const FINGER_SEEDS = [FINGER_START, [0, 0.2, -1.5, -1.0], [0, -0.7, -1.4, -0.9], [0, 0, -0.6, -0.4], [0, -1.0, -1.7, -1.2]];

const W_PEN = 4; // weight of "stay out of the phone" against reaching the target
const W_REG = 0.002; // pull toward a relaxed pose (metres per radian)

export class HandRig {
  readonly bones: Record<string, THREE.Object3D> = {};
  readonly rest: Record<string, { p: THREE.Vector3; q: THREE.Quaternion }> = {};
  private chains: Record<string, Chain> = {};
  private probes: Record<string, Probe[]> = {};
  /** Fingertip centre in each distal bone's frame. */
  private tipCentre: Record<string, THREE.Vector3> = {};
  readonly thumb = THUMB_RELAXED.slice();

  private world = new THREE.Matrix4();
  private collide: Collider = () => 1;

  // scratch
  private P = Array.from({ length: 5 }, () => new THREE.Vector3());
  private Q = Array.from({ length: 5 }, () => new THREE.Quaternion());
  private rots: (THREE.Quaternion | null)[] = [new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Quaternion(), null, null];
  private tq = new THREE.Quaternion();
  private tv = new THREE.Vector3();
  private w = new THREE.Vector3();

  /**
   * @param extents per-bone bounds (bone frame, model units) of the mesh each
   * bone carries: used to size the collision spheres and find fingertips.
   * @param scale model-to-world scale of the hand.
   */
  constructor(root: THREE.Object3D, extents: Record<string, THREE.Box3>, scale: number) {
    root.traverse((o) => {
      if ((o as THREE.Bone).isBone) this.bones[o.name] = o;
    });
    for (const n in this.bones) this.rest[n] = { p: this.bones[n].position.clone(), q: this.bones[n].quaternion.clone() };

    const def: Record<string, string[]> = {
      thumb: ['thumb-metacarpal', 'thumb-phalanx-proximal', 'thumb-phalanx-distal', 'thumb-tip'],
    };
    for (const f of FINGERS) {
      def[f] = [`${f}-metacarpal`, `${f}-phalanx-proximal`, `${f}-phalanx-intermediate`, `${f}-phalanx-distal`, `${f}-tip`];
    }
    for (const c in def) {
      const names = def[c];
      const offset: THREE.Vector3[] = [];
      const rel: THREE.Quaternion[] = [];
      for (let i = 0; i < names.length - 1; i++) {
        const a = this.rest[names[i]];
        const b = this.rest[names[i + 1]];
        const inv = a.q.clone().invert();
        offset.push(b.p.clone().sub(a.p).applyQuaternion(inv));
        rel.push(inv.clone().multiply(b.q));
      }
      this.chains[c] = { names, offset, rel };
    }

    // Collision spheres along each digit.
    const rad = (name: string, f = 1) => {
      const b = extents[name];
      return Math.min(b.max.x - b.min.x, b.max.y - b.min.y) * 0.5 * f * scale;
    };
    for (const f of FINGERS) {
      const { names, offset } = this.chains[f];
      const d = extents[names[3]];
      const half = (d.max.y - d.min.y) / 2;
      const tip = new THREE.Vector3(0, (d.max.y + d.min.y) / 2, d.min.z + half);
      this.tipCentre[f] = tip;
      this.probes[f] = [
        { k: 1, at: offset[1].clone().multiplyScalar(0.5), r: rad(names[1], 0.9) },
        { k: 2, at: new THREE.Vector3(), r: rad(names[2], 0.95) },
        { k: 2, at: offset[2].clone().multiplyScalar(0.5), r: rad(names[2], 0.9) },
        { k: 3, at: new THREE.Vector3(), r: rad(names[3], 0.95) },
        { k: 3, at: tip.clone().multiplyScalar(0.5), r: rad(names[3], 0.9) },
        { k: 3, at: tip, r: half * 0.9 * scale },
      ];
    }
    const t = this.chains.thumb;
    this.probes.thumb = [
      { k: 0, at: t.offset[0].clone().multiplyScalar(0.6), r: rad(t.names[0], 0.45) },
      { k: 1, at: new THREE.Vector3(), r: rad(t.names[1], 0.8) },
      { k: 1, at: t.offset[1].clone().multiplyScalar(0.5), r: rad(t.names[1], 0.8) },
      { k: 2, at: new THREE.Vector3(), r: rad(t.names[2], 0.8) },
    ];
  }

  /** Where the hand is (armature → world) and what it must not pass through. */
  setWorld(matrixWorld: THREE.Matrix4, collide: Collider) {
    this.world = matrixWorld;
    this.collide = collide;
  }

  /** Forward kinematics into this.P / this.Q; optionally writes the bones. */
  private fk(chain: string, rots: (THREE.Quaternion | null)[], write: boolean) {
    const { names, offset, rel } = this.chains[chain];
    const { P, Q } = this;
    P[0].copy(this.rest[names[0]].p);
    Q[0].copy(this.rest[names[0]].q);
    if (rots[0]) Q[0].multiply(rots[0]);
    for (let k = 1; k < names.length; k++) {
      P[k].copy(offset[k - 1]).applyQuaternion(Q[k - 1]).add(P[k - 1]);
      Q[k].copy(Q[k - 1]).multiply(rel[k - 1]);
      if (rots[k]) Q[k].multiply(rots[k]!);
    }
    if (write) {
      for (let k = 0; k < names.length; k++) {
        this.bones[names[k]].position.copy(P[k]);
        this.bones[names[k]].quaternion.copy(Q[k]);
      }
    }
  }

  /** World position of a point given in joint k's frame (after fk). */
  private toWorld(k: number, at: THREE.Vector3, out: THREE.Vector3) {
    return out.copy(at).applyQuaternion(this.Q[k]).add(this.P[k]).applyMatrix4(this.world);
  }

  /** Penetration residuals for a chain's probes (after fk). */
  private pushPenetration(chain: string, out: number[]) {
    for (const pr of this.probes[chain]) {
      const d = this.collide(this.toWorld(pr.k, pr.at, this.w));
      out.push(W_PEN * Math.max(0, pr.r - d));
    }
  }

  /** How deep (metres) the chain currently sinks into the phone. */
  private penetration(chain: string) {
    let worst = 0;
    for (const pr of this.probes[chain]) worst = Math.max(worst, pr.r - this.collide(this.toWorld(pr.k, pr.at, this.w)));
    return worst;
  }

  /**
   * Curl a finger so its fingertip centre goes as close as it can to target
   * (world space) without entering the phone. Run once per layout.
   */
  wrapFinger(f: Finger, target: THREE.Vector3) {
    const rots: (THREE.Quaternion | null)[] = [null, new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Quaternion(), null];
    const set = (p: number[]) => {
      qy(p[0], rots[1]!).multiply(qx(p[1], this.tq));
      qx(p[2], rots[2]!);
      qx(p[3], rots[3]!);
      this.fk(f, rots, false);
    };
    const tip = this.tipCentre[f];
    const res = (p: number[], out: number[]) => {
      set(p);
      out.length = 0;
      const c = this.toWorld(3, tip, this.w);
      out.push(c.x - target.x, c.y - target.y, c.z - target.z);
      this.pushPenetration(f, out);
      // Tendons couple the last two joints: DIP bends about 2/3 of PIP.
      out.push(0.006 * (p[3] - 0.67 * p[2]));
      for (let i = 0; i < 4; i++) out.push(W_REG * (p[i] - FINGER_START[i]));
    };
    // Several starting curls: a single start can get trapped with the finger
    // threaded through the phone.
    let best = Infinity;
    const p = FINGER_START.slice();
    for (const seed of FINGER_SEEDS) {
      const q = seed.slice();
      const c = levenbergMarquardt(q, FINGER_LO, FINGER_HI, res, 60);
      if (c < best) {
        best = c;
        for (let i = 0; i < 4; i++) p[i] = q[i];
      }
    }
    set(p);
    this.fk(f, rots, true);
  }

  private thumbPose(p: number[]) {
    const r = this.rots;
    qx(p[0], r[0]!).multiply(qy(p[1], this.tq)).multiply(qz(ROLL_CMC, this.tq));
    qz(ROLL_MCP, r[1]!).multiply(qx(p[2], this.tq));
    qx(p[3], r[2]!);
    r[3] = null;
    this.fk('thumb', r, false);
  }

  /**
   * Thumb IK: put the thumb tip on T (world space) while keeping the whole
   * thumb in front of the glass. Warm-started from the previous frame; if
   * that lands in a bad pose (after a jump in scroll position), it restarts
   * from relaxed poses and keeps the best. Returns the tip error in metres.
   */
  solveThumb(T: THREE.Vector3, iters = 6) {
    const res = (p: number[], out: number[]) => {
      this.thumbPose(p);
      out.length = 0;
      const tip = this.w.copy(this.P[3]).applyMatrix4(this.world);
      out.push(tip.x - T.x, tip.y - T.y, tip.z - T.z);
      this.pushPenetration('thumb', out);
      for (let i = 0; i < 4; i++) out.push(W_REG * (p[i] - THUMB_RELAXED[i]));
    };
    const p = this.thumb;
    let cost = levenbergMarquardt(p, THUMB_LO, THUMB_HI, res, iters);
    this.thumbPose(p);
    if (cost > 5e-6 || this.penetration('thumb') > 6e-4) {
      for (const seed of [THUMB_RELAXED, [0.35, 0.25, -0.6, -0.4], [-0.35, -0.2, -0.2, -0.1]]) {
        const q = seed.slice();
        const c = levenbergMarquardt(q, THUMB_LO, THUMB_HI, res, 30);
        if (c < cost) {
          cost = c;
          for (let i = 0; i < 4; i++) p[i] = q[i];
        }
      }
      this.thumbPose(p);
    }
    this.fk('thumb', this.rots, true);
    return this.w.copy(this.P[3]).applyMatrix4(this.world).distanceTo(T);
  }

  /** Rest-pose position of a joint (armature space). */
  restPos(name: string) {
    return this.tv.copy(this.rest[name].p);
  }

  static fingers = FINGERS;
}

/**
 * Box-bounded Levenberg-Marquardt over a residual function, numeric
 * Jacobian. Updates p in place and returns the final sum of squares.
 */
function levenbergMarquardt(p: number[], lo: number[], hi: number[], res: (p: number[], out: number[]) => void, iters: number) {
  const n = p.length;
  const EPS = 1e-4;
  let r: number[] = [];
  let rt: number[] = [];
  res(p, r);
  let cost = sumSq(r);
  const J: number[][] = Array.from({ length: n }, () => []);
  const trial = p.slice();
  const A: number[][] = Array.from({ length: n }, () => new Array(n).fill(0));
  const g = new Array(n).fill(0);
  let mu = 1e-4;
  for (let it = 0; it < iters && cost > 1e-12; it++) {
    for (let i = 0; i < n; i++) {
      const keep = p[i];
      p[i] = keep + EPS;
      res(p, rt);
      p[i] = keep;
      const col = J[i];
      col.length = r.length;
      for (let k = 0; k < r.length; k++) col[k] = (rt[k] - r[k]) / EPS;
    }
    for (let i = 0; i < n; i++) {
      for (let j = i; j < n; j++) {
        let s = 0;
        for (let k = 0; k < r.length; k++) s += J[i][k] * J[j][k];
        A[i][j] = A[j][i] = s;
      }
      let s = 0;
      for (let k = 0; k < r.length; k++) s += J[i][k] * r[k];
      g[i] = -s;
    }
    for (let i = 0; i < n; i++) A[i][i] += mu + 1e-9;
    const d = solveLinear(A, g);
    for (let i = 0; i < n; i++) trial[i] = Math.min(hi[i], Math.max(lo[i], p[i] + Math.max(-0.35, Math.min(0.35, d[i]))));
    res(trial, rt);
    const c = sumSq(rt);
    if (c < cost) {
      for (let i = 0; i < n; i++) p[i] = trial[i];
      [r, rt] = [rt, r];
      cost = c;
      mu *= 0.3;
    } else {
      mu *= 6;
    }
  }
  res(p, r);
  return sumSq(r);
}

function sumSq(r: number[]) {
  let s = 0;
  for (const v of r) s += v * v;
  return s;
}

function solveLinear(A0: number[][], b: number[]) {
  const n = b.length;
  const M = A0.map((row, i) => [...row, b[i]]);
  for (let c = 0; c < n; c++) {
    let piv = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[piv][c])) piv = r;
    [M[c], M[piv]] = [M[piv], M[c]];
    for (let r = c + 1; r < n; r++) {
      const f = M[r][c] / M[c][c];
      for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k];
    }
  }
  const x = new Array(n).fill(0);
  for (let r = n - 1; r >= 0; r--) {
    let s = M[r][n];
    for (let k = r + 1; k < n; k++) s -= M[r][k] * x[k];
    x[r] = s / M[r][r];
  }
  return x;
}
