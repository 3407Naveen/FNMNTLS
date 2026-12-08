'use client';

import { useRef, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// ── Camera dolly driven by scroll ────────────
function ScrollCamera({ progressRef }: { progressRef: React.MutableRefObject<number> }) {
  const { camera } = useThree();

  useFrame(() => {
    const p = progressRef.current;
    // Camera starts far back and flies through the portal
    const targetZ = THREE.MathUtils.lerp(12, -4, p);
    const targetY = THREE.MathUtils.lerp(0, 0.5, p);

    camera.position.z += (targetZ - camera.position.z) * 0.08;
    camera.position.y += (targetY - camera.position.y) * 0.08;

    // Slight FOV shift for cinematic feel
    if (camera instanceof THREE.PerspectiveCamera) {
      const targetFOV = THREE.MathUtils.lerp(50, 75, p);
      camera.fov += (targetFOV - camera.fov) * 0.08;
      camera.updateProjectionMatrix();
    }
  });

  return null;
}

// ── Portal ring geometry ──────────────────────
function PortalRing() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.15;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <torusGeometry args={[3, 0.08, 32, 100]} />
        <meshStandardMaterial
          color="#C0C0C0"
          metalness={0.95}
          roughness={0.05}
          emissive="#222222"
          emissiveIntensity={0.3}
        />
      </mesh>
    </Float>
  );
}

// ── Inner portal ring (smaller, offset) ──────
function InnerRing() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = -state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.15;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
      <mesh ref={meshRef} position={[0, 0, 0.5]}>
        <torusGeometry args={[2, 0.04, 24, 80]} />
        <meshStandardMaterial
          color="#888888"
          metalness={0.9}
          roughness={0.1}
          emissive="#111111"
          emissiveIntensity={0.2}
        />
      </mesh>
    </Float>
  );
}

// ── Floating particles ────────────────────────
function Particles() {
  const pointsRef = useRef<THREE.Points>(null);
  const particleCount = 200;

  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
  }

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#C0C0C0"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

// ── Central distorted sphere ──────────────────
function CentralSphere() {
  return (
    <Float speed={1} rotationIntensity={0.1} floatIntensity={0.2}>
      <mesh position={[0, 0, -2]}>
        <icosahedronGeometry args={[0.8, 4]} />
        <MeshDistortMaterial
          color="#1a1a1a"
          metalness={0.8}
          roughness={0.2}
          distort={0.3}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

// ── 3D Scene ──────────────────────────────────
function Scene({ progressRef }: { progressRef: React.MutableRefObject<number> }) {
  return (
    <>
      <ScrollCamera progressRef={progressRef} />
      <ambientLight intensity={0.15} />
      <pointLight position={[5, 5, 5]} intensity={0.8} color="#C0C0C0" />
      <pointLight position={[-5, -3, 3]} intensity={0.4} color="#444444" />
      <spotLight
        position={[0, 10, 5]}
        angle={0.3}
        penumbra={0.8}
        intensity={0.6}
        color="#FFFFFF"
      />
      <PortalRing />
      <InnerRing />
      <CentralSphere />
      <Particles />
      <Environment preset="night" />
      <fog attach="fog" args={['#0A0A0A', 8, 25]} />
    </>
  );
}

// ── Exported Section ──────────────────────────
export default function ZoomPortal() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);

  useEffect(() => {
    if (!sectionRef.current) return;

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: '+=1600',
      scrub: 1,
      pin: true,
      onUpdate: (self) => {
        progressRef.current = self.progress;
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <div ref={sectionRef} className="zoom-portal-sticky">
      <div className="zoom-portal-canvas">
        <Suspense fallback={null}>
          <Canvas
            camera={{ position: [0, 0, 12], fov: 50 }}
            dpr={[1, 1.5]}
            style={{ background: '#0A0A0A' }}
            gl={{ antialias: true, alpha: false }}
          >
            <Scene progressRef={progressRef} />
          </Canvas>
        </Suspense>
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
          zIndex: 10,
          textAlign: 'center',
          padding: '0 var(--gutter)',
        }}
      >
        <span className="eyebrow" style={{ marginBottom: '1rem', color: 'var(--color-silver)' }}>
          THE NEXT HORIZON
        </span>
        <h2 className="headline-lg" style={{ maxWidth: '800px', color: 'var(--color-white)' }}>
          Step into the future of your brand.
        </h2>
      </div>
    </div>
  );
}
