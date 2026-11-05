import { Suspense, useMemo, useRef, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { drawScreen, SCREEN_H, SCREEN_W } from './screenPainter';

const BODY_W = 2.3;
const BODY_H = 4.7;
const BODY_D = 0.22;

/** The phone: rounded titanium body, animated canvas screen, island and side buttons. */
function Phone() {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = SCREEN_W;
    canvas.height = SCREEN_H;
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, []);
  const lastPaint = useRef(0);

  useFrame(({ clock }) => {
    // Repaint at 30fps
    const t = clock.elapsedTime;
    if (t - lastPaint.current < 1 / 30) return;
    lastPaint.current = t;
    const canvas = texture.image as HTMLCanvasElement;
    drawScreen(canvas.getContext('2d')!, t);
    texture.needsUpdate = true;
  });

  return (
    <group>
      {/* Outer titanium edge frame */}
      <RoundedBox args={[BODY_W, BODY_H, BODY_D]} radius={0.24} smoothness={8}>
        <meshPhysicalMaterial
          color="#0f172a"
          metalness={0.85}
          roughness={0.22}
          clearcoat={0.9}
          clearcoatRoughness={0.15}
        />
      </RoundedBox>

      {/* Screen display */}
      <mesh position={[0, 0, BODY_D / 2 + 0.002]}>
        <planeGeometry args={[BODY_W - 0.16, BODY_H - 0.16]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>

      {/* Glass screen specular highlight sheet */}
      <mesh position={[0, 0, BODY_D / 2 + 0.004]}>
        <planeGeometry args={[BODY_W - 0.16, BODY_H - 0.16]} />
        <meshPhysicalMaterial
          transparent
          opacity={0.06}
          roughness={0.1}
          metalness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>

      {/* Dynamic island pill */}
      <RoundedBox
        args={[0.66, 0.18, 0.02]}
        radius={0.09}
        position={[0, BODY_H / 2 - 0.28, BODY_D / 2 + 0.007]}
      >
        <meshStandardMaterial color="#000000" roughness={0.7} />
      </RoundedBox>

      {/* Side buttons */}
      <RoundedBox args={[0.03, 0.42, 0.08]} radius={0.012} position={[-BODY_W / 2 - 0.012, 0.9, 0]}>
        <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.3} />
      </RoundedBox>
      <RoundedBox args={[0.03, 0.42, 0.08]} radius={0.012} position={[-BODY_W / 2 - 0.012, 0.35, 0]}>
        <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.3} />
      </RoundedBox>
      <RoundedBox args={[0.03, 0.62, 0.08]} radius={0.012} position={[BODY_W / 2 + 0.012, 0.7, 0]}>
        <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.3} />
      </RoundedBox>

      {/* Back camera bump */}
      <RoundedBox args={[0.82, 0.82, 0.08]} radius={0.2} position={[-0.55, 1.75, -BODY_D / 2 - 0.02]}>
        <meshStandardMaterial color="#111827" metalness={0.75} roughness={0.3} />
      </RoundedBox>
      {[
        [-0.72, 1.92],
        [-0.38, 1.92],
        [-0.72, 1.58],
      ].map(([x, y], i) => (
        <mesh key={i} position={[x, y, -BODY_D / 2 - 0.07]} rotation={[0, Math.PI, 0]}>
          <circleGeometry args={[0.11, 24]} />
          <meshStandardMaterial color="#030712" metalness={0.9} roughness={0.15} />
        </mesh>
      ))}
    </group>
  );
}

/** Interactive mouse tilt rig */
function Rig({ children }: { children: ReactNode }) {
  const group = useRef<THREE.Group>(null);
  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const targetY = state.pointer.x * 0.4;
    const targetX = -state.pointer.y * 0.22;
    const k = Math.min(1, dt * 3.5);
    g.rotation.y += (targetY - g.rotation.y) * k;
    g.rotation.x += (targetX - g.rotation.x) * k;
  });
  return <group ref={group}>{children}</group>;
}

function supportsWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

/** Fallback static card when WebGL is unavailable */
function Fallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative h-[440px] w-[220px] rounded-[2.6rem] border border-white/10 bg-gradient-to-b from-surface-2 to-base p-3 shadow-2xl">
        <div className="h-full w-full rounded-[2rem] bg-gradient-to-br from-sky/20 via-violet/10 to-lime/10" />
      </div>
    </div>
  );
}

export default function PhoneScene() {
  if (!supportsWebGL()) return <Fallback />;

  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 8.8], fov: 32 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 6]} intensity={1.8} />
      <directionalLight position={[-5, -2, 4]} intensity={0.6} color="#38bdf8" />
      <pointLight position={[0, -4, 3]} intensity={0.6} color="#a78bfa" />
      <Suspense fallback={null}>
        <Rig>
          <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.5}>
            <group rotation={[0.08, -0.32, 0.02]}>
              <Phone />
            </group>
          </Float>
        </Rig>
        <Sparkles count={40} scale={[8, 6, 4]} size={1.6} speed={0.2} color="#38bdf8" opacity={0.3} />
      </Suspense>
    </Canvas>
  );
}
