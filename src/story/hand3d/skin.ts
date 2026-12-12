import * as THREE from 'three';

// Turning the generic, glove-like XR hand into a believable human one:
//  - sculpt(): slimmer, tapering fingers (the model's are uniform tubes);
//  - paint():  per-vertex skin tone (lighter palms, darker knuckles,
//              flushed fingertips);
//  - skinMaterial(): wrap lighting tinted red at the shadow edge, a cheap
//              stand-in for light scattering under the skin;
//  - addNails(): nails moulded onto each fingertip's surface.
// All of it runs once, on load, in the model's bind pose.

const DIGITS = ['thumb', 'index-finger', 'middle-finger', 'ring-finger', 'pinky-finger'];

/** [width, thickness] scale about each bone's own axis. */
const TAPER: Record<string, [number, number]> = {
  'thumb-phalanx-proximal': [0.92, 0.95],
  'thumb-phalanx-distal': [0.86, 0.9],
  'thumb-tip': [0.84, 0.88],
};
for (const f of DIGITS.slice(1)) {
  TAPER[`${f}-phalanx-proximal`] = [0.94, 0.95];
  TAPER[`${f}-phalanx-intermediate`] = [0.89, 0.92];
  TAPER[`${f}-phalanx-distal`] = [0.84, 0.88];
  TAPER[`${f}-tip`] = [0.82, 0.86];
}

const v3 = new THREE.Vector3();

function dominant(mesh: THREE.SkinnedMesh, i: number) {
  const sw = mesh.geometry.attributes.skinWeight;
  const si = mesh.geometry.attributes.skinIndex;
  let best = -1;
  let bi = 0;
  for (let k = 0; k < 4; k++) {
    const w = sw.getComponent(i, k);
    if (w > best) {
      best = w;
      bi = si.getComponent(i, k);
    }
  }
  return bi;
}

const ss = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Slim the fingers and thumb, blending each bone's scale by skin weight. */
export function sculpt(mesh: THREE.SkinnedMesh) {
  const { bones, boneInverses } = mesh.skeleton;
  const M = bones.map((b, i) => {
    const t = TAPER[b.name];
    if (!t) return null;
    const bind = boneInverses[i].clone().invert();
    return bind.multiply(new THREE.Matrix4().makeScale(t[0], t[1], 1)).multiply(boneInverses[i]);
  });
  const geo = mesh.geometry;
  const pos = geo.attributes.position;
  const sw = geo.attributes.skinWeight;
  const si = geo.attributes.skinIndex;
  const p = new THREE.Vector3();
  const acc = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i);
    acc.set(0, 0, 0);
    let wsum = 0;
    for (let k = 0; k < 4; k++) {
      const w = sw.getComponent(i, k);
      if (!w) continue;
      const m = M[si.getComponent(i, k)];
      v3.copy(p);
      if (m) v3.applyMatrix4(m);
      acc.addScaledVector(v3, w);
      wsum += w;
    }
    if (wsum > 0) pos.setXYZ(i, acc.x / wsum, acc.y / wsum, acc.z / wsum);
  }
  pos.needsUpdate = true;
}

/** Bounds of the vertices each bone dominates, in that bone's own frame. */
export function boneExtents(mesh: THREE.SkinnedMesh) {
  const { bones, boneInverses } = mesh.skeleton;
  const out: Record<string, THREE.Box3> = {};
  for (const b of bones) out[b.name] = new THREE.Box3();
  const pos = mesh.geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const b = dominant(mesh, i);
    out[bones[b].name].expandByPoint(v3.fromBufferAttribute(pos, i).applyMatrix4(boneInverses[b]));
  }
  return out;
}

const PALM = [1.12, 1.05, 1.0];
const KNUCKLE = [0.84, 0.76, 0.74];
const CREASE = [0.8, 0.72, 0.7];
const FLUSH = [1.06, 0.88, 0.86];

/** Per-vertex skin tone multipliers (written as a colour attribute). */
export function paint(mesh: THREE.SkinnedMesh, ext: Record<string, THREE.Box3>) {
  const { bones, boneInverses } = mesh.skeleton;
  const geo = mesh.geometry;
  const pos = geo.attributes.position;
  const sw = geo.attributes.skinWeight;
  const si = geo.attributes.skinIndex;
  const col = new Float32Array(pos.count * 3);
  const t = [0, 0, 0];
  const p = new THREE.Vector3();
  const mix = (c: number[], a: number) => {
    t[0] *= 1 + (c[0] - 1) * a;
    t[1] *= 1 + (c[1] - 1) * a;
    t[2] *= 1 + (c[2] - 1) * a;
  };
  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i);
    let r = 0;
    let g = 0;
    let b = 0;
    let wsum = 0;
    for (let k = 0; k < 4; k++) {
      const w = sw.getComponent(i, k);
      if (!w) continue;
      const bi = si.getComponent(i, k);
      const name = bones[bi].name;
      const e = ext[name];
      const l = v3.copy(p).applyMatrix4(boneInverses[bi]);
      t[0] = t[1] = t[2] = 1;
      if (!e.isEmpty()) {
        const cy = (e.max.y + e.min.y) / 2;
        const yn = (l.y - cy) / Math.max(1e-4, (e.max.y - e.min.y) / 2); // -1 palm side, +1 back
        mix(PALM, 0.9 * ss(0.15, -0.6, yn));
        if (name.includes('phalanx')) {
          const near = 1 - ss(0, 0.0075, Math.abs(l.z));
          mix(KNUCKLE, near * ss(0.1, 0.75, yn));
          mix(CREASE, (1 - ss(0, 0.0022, Math.abs(l.z))) * ss(-0.2, -0.75, yn) * 0.7);
        }
        if (name.endsWith('distal')) mix(FLUSH, ss(0.3, 0.85, l.z / Math.min(-1e-4, e.min.z)));
      }
      r += t[0] * w;
      g += t[1] * w;
      b += t[2] * w;
      wsum += w;
    }
    // Faint low-frequency mottling: real skin is never one flat tone.
    const n = 1 + 0.035 * Math.sin(p.x * 310 + 1.7) * Math.sin(p.y * 270 + 0.4) * Math.sin(p.z * 350 + 2.3);
    col[i * 3] = (r / wsum) * n;
    col[i * 3 + 1] = (g / wsum) * (n * 0.98 + 0.02);
    col[i * 3 + 2] = (b / wsum) * (n * 0.98 + 0.02);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
}

/**
 * Skin: physical material whose direct diffuse uses per-channel wrap
 * lighting, so red light bleeds past the shadow edge as it does in skin.
 */
export function skinMaterial(params: THREE.MeshPhysicalMaterialParameters) {
  const m = new THREE.MeshPhysicalMaterial({ ...params, vertexColors: true });
  const LINE = 'reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );';
  m.onBeforeCompile = (sh) => {
    const chunk = THREE.ShaderChunk.lights_physical_pars_fragment;
    if (!chunk.includes(LINE)) return;
    sh.fragmentShader = sh.fragmentShader.replace(
      '#include <lights_physical_pars_fragment>',
      chunk.replace(
        LINE,
        `{
          float nl = dot( geometryNormal, directLight.direction );
          vec3 wrap = vec3( 0.5, 0.26, 0.2 );
          vec3 sss = clamp( ( vec3( nl ) + wrap ) / ( 1.0 + wrap ), 0.0, 1.0 );
          reflectedLight.directDiffuse += sss * directLight.color * BRDF_Lambert( material.diffuseColor );
        }`,
      ),
    );
  };
  m.customProgramCacheKey = () => 'hand-skin';
  return m;
}

/** Ray (from +Y straight down) against a triangle list; returns hit and face normal. */
function castDown(tris: Float32Array, x: number, z: number, hit: THREE.Vector3, n: THREE.Vector3) {
  let best = Infinity;
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const e1 = new THREE.Vector3();
  const e2 = new THREE.Vector3();
  for (let i = 0; i < tris.length; i += 9) {
    a.fromArray(tris, i);
    b.fromArray(tris, i + 3);
    c.fromArray(tris, i + 6);
    // Barycentric test in the XZ plane, then height by interpolation.
    const d = (b.z - c.z) * (a.x - c.x) + (c.x - b.x) * (a.z - c.z);
    if (Math.abs(d) < 1e-14) continue;
    const u = ((b.z - c.z) * (x - c.x) + (c.x - b.x) * (z - c.z)) / d;
    const v = ((c.z - a.z) * (x - c.x) + (a.x - c.x) * (z - c.z)) / d;
    const w = 1 - u - v;
    if (u < 0 || v < 0 || w < 0) continue;
    const y = u * a.y + v * b.y + w * c.y;
    if (-y < best) {
      best = -y;
      hit.set(x, y, z);
      e1.subVectors(b, a);
      e2.subVectors(c, a);
      n.crossVectors(e1, e2).normalize();
      if (n.y < 0) n.negate();
    }
  }
  return best < Infinity;
}

const NAIL = new THREE.Color('#9c6c5b');
const NAIL_EDGE = new THREE.Color('#bf9a86');
const NAIL_FOLD = new THREE.Color('#70402f');

/** Build a nail moulded to the back of one distal bone and attach it there. */
function buildNail(mesh: THREE.SkinnedMesh, digit: string, ext: Record<string, THREE.Box3>, mat: THREE.Material) {
  const { bones, boneInverses } = mesh.skeleton;
  const name = `${digit}-phalanx-distal`;
  const bi = bones.findIndex((b) => b.name === name);
  if (bi < 0) return;
  const e = ext[name];
  const L = -e.min.z;
  const geo = mesh.geometry;
  const pos = geo.attributes.position;
  const idx = geo.index!;
  // Triangles of the fingertip, in the distal bone's frame.
  const keep: number[] = [];
  const local = new Map<number, THREE.Vector3>();
  const lp = (vi: number) => {
    let q = local.get(vi);
    if (!q) {
      q = new THREE.Vector3().fromBufferAttribute(pos, vi).applyMatrix4(boneInverses[bi]);
      local.set(vi, q);
    }
    return q;
  };
  for (let t = 0; t < idx.count; t += 3) {
    const a = idx.getX(t);
    const b = idx.getX(t + 1);
    const c = idx.getX(t + 2);
    if (dominant(mesh, a) !== bi && dominant(mesh, b) !== bi && dominant(mesh, c) !== bi) continue;
    for (const q of [lp(a), lp(b), lp(c)]) keep.push(q.x, q.y, q.z);
  }
  const tris = new Float32Array(keep);

  const thumb = digit === 'thumb';
  const z0 = -L * (thumb ? 0.4 : 0.42); // cuticle
  const z1 = -L * (thumb ? 0.83 : 0.86); // free edge
  const halfW = (e.max.x - e.min.x) * (thumb ? 0.31 : 0.3);
  const cx = (e.max.x + e.min.x) / 2;
  const NU = 13;
  const NV = 16;
  const P: number[] = [];
  const C: number[] = [];
  const hit = new THREE.Vector3();
  const n = new THREE.Vector3();
  const col = new THREE.Color();
  for (let j = 0; j < NV; j++) {
    const v = j / (NV - 1);
    const sv = Math.abs(2 * v - 1);
    // Soft rounded outline (superellipse), a little narrower at the cuticle.
    const across = Math.pow(1 - Math.pow(sv, 2.6), 1 / 2.6) * (0.86 + 0.14 * v);
    for (let i = 0; i < NU; i++) {
      const u = (i / (NU - 1)) * 2 - 1;
      const x = cx + u * halfW * across;
      const z = z0 + (z1 - z0) * v;
      if (!castDown(tris, x, z, hit, n)) hit.set(x, e.max.y, z);
      const edge = Math.pow(Math.pow(Math.abs(u), 2.6) + Math.pow(sv, 2.6), 1 / 2.6);
      const lift = 0.00008 + 0.00032 * (1 - Math.pow(Math.min(1, edge), 6));
      P.push(hit.x + n.x * lift, hit.y + n.y * lift, hit.z + n.z * lift);
      col.copy(NAIL).lerp(NAIL_EDGE, ss(0.82, 1, v));
      col.lerp(NAIL_FOLD, ss(0.72, 1, edge) * (v < 0.9 ? 0.85 : 0.3));
      C.push(col.r, col.g, col.b);
    }
  }
  const I: number[] = [];
  for (let j = 0; j < NV - 1; j++) {
    for (let i = 0; i < NU - 1; i++) {
      const a = j * NU + i;
      I.push(a, a + NU, a + 1, a + 1, a + NU, a + NU + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  g.setIndex(I);
  g.computeVertexNormals();
  // Make sure the faces point out of the finger (+Y).
  const nrm = g.attributes.normal;
  if (nrm.getY(Math.floor(nrm.count / 2)) < 0) {
    for (let k = 0; k < I.length; k += 3) [I[k + 1], I[k + 2]] = [I[k + 2], I[k + 1]];
    g.setIndex(I);
    g.computeVertexNormals();
  }
  const nail = new THREE.Mesh(g, mat);
  nail.frustumCulled = false;
  bones[bi].add(nail);
}

export function addNails(mesh: THREE.SkinnedMesh, ext: Record<string, THREE.Box3>) {
  const mat = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.4,
    clearcoat: 0.3,
    clearcoatRoughness: 0.32,
    specularIntensity: 0.45,
  });
  for (const d of DIGITS) buildNail(mesh, d, ext, mat);
}
