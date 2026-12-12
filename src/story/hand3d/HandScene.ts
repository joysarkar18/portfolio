import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { HandRig } from './rig';
import { loopSubdivideSkinned } from './subdivide';
import { addNails, boneExtents, paint, sculpt, skinMaterial } from './skin';

// A real-proportioned, rigged right hand (WebXR generic hand, MIT) holding
// the DOM phone. The canvas sits over the phone; an invisible, depth-only
// phone shape hides whatever is behind the device, so only the thumb, the
// fingertips wrapping the left edge, the palm and the cuff show.
//
// Units are metres. The phone is 72 mm wide, centred on the origin with its
// glass at z = 0, so the hand comes out at true human scale.

export const PHONE_W = 0.072;
const PHONE_T = 0.0085;
const HAND_SCALE = 0.84;

export type HandLayout = {
  /** Phone box in CSS px. */
  w: number;
  h: number;
  bezel: number;
  sw: number;
  sh: number;
  /** Canvas box relative to the phone's top-left, CSS px. */
  left: number;
  top: number;
  cw: number;
  ch: number;
};

const SKIN = new THREE.Color('#8e5c44');
const SHEEN = new THREE.Color('#ff9f80');

let noiseTex: THREE.CanvasTexture | null = null;
/** Fine mottled noise used as skin roughness and bump, to kill the plastic look. */
function skinNoise() {
  if (noiseTex) return noiseTex;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  const img = g.createImageData(256, 256);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 150 + Math.random() * 70;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  g.filter = 'blur(1px)';
  g.drawImage(c, 0, 0);
  noiseTex = new THREE.CanvasTexture(c);
  noiseTex.wrapS = noiseTex.wrapT = THREE.RepeatWrapping;
  noiseTex.repeat.set(6, 6);
  return noiseTex;
}

export class HandScene {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(20, 1, 0.05, 3);
  private holder = new THREE.Group();
  private rig!: HandRig;
  private layoutBox?: HandLayout;
  private H = PHONE_W / 0.485;
  private occluder?: THREE.Mesh;
  private catcher?: THREE.Mesh;
  private key: THREE.DirectionalLight;
  private holderHome = new THREE.Vector3();
  private v = new THREE.Vector3();
  private loaded = false;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.VSMShadowMap;
    this.renderer.setClearColor(0x000000, 0);

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.55;

    this.key = new THREE.DirectionalLight(0xfff0e4, 2.4);
    this.key.position.set(-0.18, 0.3, 0.45);
    this.key.castShadow = true;
    this.key.shadow.mapSize.set(1024, 1024);
    const sc = this.key.shadow.camera;
    sc.left = -0.14;
    sc.right = 0.14;
    sc.top = 0.14;
    sc.bottom = -0.14;
    sc.near = 0.1;
    sc.far = 1.2;
    this.key.shadow.bias = -0.0002;
    this.key.shadow.radius = 10;
    this.key.shadow.blurSamples = 16;
    this.scene.add(this.key, this.key.target);

    const rim = new THREE.DirectionalLight(0x8fb4ff, 0.9);
    rim.position.set(0.35, 0.15, -0.3);
    this.scene.add(rim);
    this.scene.add(new THREE.HemisphereLight(0xc9d8ff, 0x3a2216, 0.55));
    this.scene.add(this.holder);
  }

  async load(url: string) {
    const gltf = await new GLTFLoader().loadAsync(url);
    const hand = gltf.scene;
    let mesh: THREE.SkinnedMesh | null = null;
    hand.traverse((o) => {
      if ((o as THREE.SkinnedMesh).isSkinnedMesh) mesh = o as THREE.SkinnedMesh;
    });
    const m = mesh as unknown as THREE.SkinnedMesh;
    sculpt(m);
    m.geometry = loopSubdivideSkinned(m.geometry);
    const ext = boneExtents(m);
    paint(m, ext);
    m.frustumCulled = false;
    m.castShadow = true;
    m.material = skinMaterial({
      color: SKIN,
      roughness: 0.6,
      roughnessMap: skinNoise(),
      bumpMap: skinNoise(),
      bumpScale: 0.5,
      sheen: 0.4,
      sheenColor: SHEEN,
      sheenRoughness: 0.5,
      specularIntensity: 0.4,
    });
    this.holder.add(hand);
    this.holder.scale.setScalar(HAND_SCALE);
    this.rig = new HandRig(hand, ext, HAND_SCALE);
    addNails(m, ext);
    this.addCuff();
    this.loaded = true;
    if (this.layoutBox) this.layout(this.layoutBox);
  }

  /** Olive corduroy shirt cuff over the cut-off wrist. */
  private addCuff() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 16;
    const g = c.getContext('2d')!;
    g.fillStyle = '#6a7446';
    g.fillRect(0, 0, 256, 16);
    for (let x = 0; x < 256; x += 8) {
      const grad = g.createLinearGradient(x, 0, x + 8, 0);
      grad.addColorStop(0, 'rgba(0,0,0,.28)');
      grad.addColorStop(0.5, 'rgba(255,255,255,.08)');
      grad.addColorStop(1, 'rgba(0,0,0,.28)');
      g.fillStyle = grad;
      g.fillRect(x, 0, 8, 16);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 1);
    const mat = new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.95, sheen: 0.6, sheenColor: new THREE.Color('#c8d39a'), side: THREE.DoubleSide });
    const geo = new THREE.CylinderGeometry(0.036, 0.042, 0.22, 40, 1, true);
    geo.rotateX(Math.PI / 2);
    geo.scale(1, 0.72, 1);
    const cuff = new THREE.Mesh(geo, mat);
    cuff.castShadow = true;
    // Wrist joint: -Z points to the fingers, so the forearm runs along +Z.
    cuff.position.set(0, 0.002, 0.118);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.0035, 10, 48), mat);
    rim.scale.set(1, 0.72, 1);
    rim.position.set(0, 0.002, 0.008);
    const wrist = this.rig.bones['wrist'];
    wrist.add(cuff, rim);
  }

  private buildPhone() {
    const W = PHONE_W;
    const H = this.H;
    const r = W * 0.15;
    const s = new THREE.Shape();
    s.moveTo(-W / 2 + r, -H / 2);
    s.lineTo(W / 2 - r, -H / 2);
    s.quadraticCurveTo(W / 2, -H / 2, W / 2, -H / 2 + r);
    s.lineTo(W / 2, H / 2 - r);
    s.quadraticCurveTo(W / 2, H / 2, W / 2 - r, H / 2);
    s.lineTo(-W / 2 + r, H / 2);
    s.quadraticCurveTo(-W / 2, H / 2, -W / 2, H / 2 - r);
    s.lineTo(-W / 2, -H / 2 + r);
    s.quadraticCurveTo(-W / 2, -H / 2, -W / 2 + r, -H / 2);
    const geo = new THREE.ExtrudeGeometry(s, { depth: PHONE_T, bevelEnabled: false });
    geo.translate(0, 0, -PHONE_T);
    this.occluder = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ colorWrite: false }));
    this.occluder.renderOrder = -1;
    this.scene.add(this.occluder);

    // Shadow catcher on the glass: darkens the DOM screen under the thumb.
    const sg = new THREE.ShapeGeometry(s);
    this.catcher = new THREE.Mesh(sg, new THREE.ShadowMaterial({ opacity: 0.24, depthWrite: false }));
    this.catcher.position.z = 0.0004;
    this.catcher.receiveShadow = true;
    this.catcher.renderOrder = 1;
    this.scene.add(this.catcher);
  }

  /** Signed distance (metres) from a world point to the phone body; negative inside. */
  private phoneSdf = (p: THREE.Vector3) => {
    const hw = PHONE_W / 2;
    const hh = this.H / 2;
    const rc = PHONE_W * 0.15;
    const qx = Math.abs(p.x) - (hw - rc);
    const qy = Math.abs(p.y) - (hh - rc);
    const d2 = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - rc;
    const dz = Math.abs(p.z + PHONE_T / 2) - PHONE_T / 2;
    return Math.hypot(Math.max(d2, 0), Math.max(dz, 0)) + Math.min(Math.max(d2, dz), 0);
  };

  /** Place the palm behind the phone and hook the four fingers around its left edge. */
  private placeHand() {
    const F = new THREE.Vector3(-1, 0.3, 0).normalize();
    const N = new THREE.Vector3(0, 0, 1);
    N.sub(F.clone().multiplyScalar(N.dot(F))).normalize();
    const R = F.clone().cross(N);
    const Ms = new THREE.Matrix4().makeBasis(R, F, N);
    const Mm = new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, -1, 0), new THREE.Vector3(-1, 0, 0));
    this.holder.quaternion.setFromRotationMatrix(Ms.multiply(Mm.transpose()));
    const anchor = this.rig.restPos('middle-finger-phalanx-proximal').clone().multiplyScalar(HAND_SCALE).applyQuaternion(this.holder.quaternion);
    this.holderHome.set(-0.004, -0.04, -0.024).sub(anchor);
    this.holder.position.copy(this.holderHome);
    this.holder.updateMatrixWorld(true);
    this.rig.setWorld(this.holder.matrixWorld, this.phoneSdf);

    // Where each fingertip's centre is pulled: onto the front-left edge, so
    // the tips hook over the rim as in a real one-handed grip. The solver
    // stops them at the phone's surface.
    const tips: Record<string, [number, number, number]> = {
      'index-finger': [-0.0352, 0.006, 0.0045],
      'middle-finger': [-0.0352, 0.004, 0.0045],
      'ring-finger': [-0.036, 0.002, 0.003],
      'pinky-finger': [-0.0375, 0.0, 0.0],
    };
    for (const f of HandRig.fingers) {
      const pip = this.holder.localToWorld(this.rig.restPos(`${f}-phalanx-intermediate`).clone());
      const [tx, dy, tz] = tips[f];
      this.rig.wrapFinger(f, new THREE.Vector3(tx, pip.y + dy, tz));
    }
  }

  layout(l: HandLayout) {
    this.layoutBox = l;
    this.renderer.setSize(l.cw, l.ch, false);
    const s = l.w / PHONE_W; // px per metre at the glass
    this.H = PHONE_W * (l.h / l.w);
    // Canvas centre in phone metres (phone centre = origin, y up).
    const cx = (l.left + l.cw / 2 - l.w / 2) / s;
    const cy = -(l.top + l.ch / 2 - l.h / 2) / s;
    const D = 0.42;
    this.camera.aspect = l.cw / l.ch;
    this.camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(l.ch / s / 2 / D));
    this.camera.position.set(cx, cy, D);
    this.camera.lookAt(cx, cy, 0);
    this.camera.updateProjectionMatrix();
    if (this.loaded) {
      if (this.occluder) this.scene.remove(this.occluder, this.catcher!);
      this.buildPhone();
      this.placeHand();
    }
  }

  /** Screen-normalised point on the glass → world metres. */
  private glass(nx: number, ny: number, out: THREE.Vector3) {
    const l = this.layoutBox!;
    const m = PHONE_W / l.w;
    return out.set(-PHONE_W / 2 + (l.bezel + nx * l.sw) * m, this.H / 2 - (l.bezel + ny * l.sh) * m, 0);
  }

  /**
   * Pose the thumb so its pad touches (nx, ny) on the screen when press = 1,
   * hovering above it when press = 0, and render.
   */
  update(nx: number, ny: number, press: number, rest: { x: number; y: number }) {
    if (!this.loaded || !this.layoutBox) return;
    const contact = this.glass(nx, ny, new THREE.Vector3());
    const restW = this.glass(rest.x, rest.y, new THREE.Vector3());

    // The grip slides a couple of millimetres along the edge with the thumb.
    this.holder.position.set(this.holderHome.x, this.holderHome.y + (contact.y - restW.y) * 0.04, this.holderHome.z);
    this.holder.updateMatrixWorld(true);

    // The tip joint sits a little past and above the pad that touches the glass.
    const cmc = this.holder.localToWorld(this.v.copy(this.rig.restPos('thumb-metacarpal')));
    const dir = cmc.sub(contact).negate().setZ(0).normalize();
    const lift = 1 - press;
    const target = contact.clone().addScaledVector(dir, 0.0045);
    target.z = 0.0062 + 0.017 * lift;
    this.rig.solveThumb(target);

    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.renderer.dispose();
  }
}
