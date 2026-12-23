"use client";

import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Float, Sparkles, Stars } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

function Particles() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const values = new Float32Array(90 * 3);
    for (let i = 0; i < 90; i++) {
      values[i * 3] = (Math.random() - 0.5) * 8;
      values[i * 3 + 1] = (Math.random() - 0.5) * 5;
      values[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    return values;
  }, []);
  useFrame((_, delta) => { if (ref.current) ref.current.rotation.y += delta * 0.025; });
  return <points ref={ref}><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry><pointsMaterial size={0.018} color="#70b7ff" transparent opacity={0.7} /></points>;
}

function PortraitAvatar({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const texture = useLoader(THREE.TextureLoader, "/images/profile/shahzaib.jpg");
  const mouse = useMemo(() => new THREE.Vector2(), []);
  const viewport = useThree((state) => state.viewport);
  const imageAspect = texture.image.width / texture.image.height;
  const maxWidth = Math.min(3.05, viewport.width * 0.88);
  const maxHeight = Math.min(3.4, viewport.height * 0.82);
  const photoWidth = imageAspect >= maxWidth / maxHeight ? maxWidth : maxHeight * imageAspect;
  const photoHeight = photoWidth / imageAspect;

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
  }, [texture]);

  useFrame((state) => {
    if (reducedMotion || !group.current) return;
    mouse.lerp(state.pointer, 0.055);
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      mouse.x * 0.16,
      0.055,
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -mouse.y * 0.09,
      0.055,
    );
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, mouse.x * 0.16, 0.04);
    group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, -0.05 + mouse.y * 0.08, 0.04);
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.15}
      rotationIntensity={reducedMotion ? 0 : 0.035}
      floatIntensity={reducedMotion ? 0 : 0.12}
    >
      <group ref={group} position={[0, -0.05, 0]}>
        <mesh position={[0, 0, -0.15]}>
          <planeGeometry args={[photoWidth + 0.16, photoHeight + 0.16]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.24} />
        </mesh>
        <mesh position={[0, 0, -0.08]}>
          <planeGeometry args={[photoWidth + 0.12, photoHeight + 0.12]} />
          <meshBasicMaterial color="#070b14" />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[photoWidth, photoHeight]} />
          <meshBasicMaterial map={texture} />
        </mesh>

        <mesh position={[0, photoHeight / 2 + 0.025, 0.1]}>
          <planeGeometry args={[photoWidth + 0.05, 0.018]} />
          <meshBasicMaterial color="#7dd3fc" transparent opacity={0.8} />
        </mesh>
        <mesh position={[0, -photoHeight / 2 - 0.025, 0.1]}>
          <planeGeometry args={[photoWidth + 0.05, 0.018]} />
          <meshBasicMaterial color="#7dd3fc" transparent opacity={0.8} />
        </mesh>
        <mesh position={[-photoWidth / 2 - 0.025, 0, 0.1]}>
          <planeGeometry args={[0.018, photoHeight]} />
          <meshBasicMaterial color="#7dd3fc" transparent opacity={0.8} />
        </mesh>
        <mesh position={[photoWidth / 2 + 0.025, 0, 0.1]}>
          <planeGeometry args={[0.018, photoHeight]} />
          <meshBasicMaterial color="#7dd3fc" transparent opacity={0.8} />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroScene() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <div className="scene-shell">
      <Canvas camera={{ position: [0, 0.2, 5.2], fov: 38 }} dpr={[1, 1.25]} gl={{ antialias: true, alpha: true }}>
        {!reduced && <Stars radius={18} depth={12} count={80} factor={1.5} saturation={0} fade />}
        {!reduced && <Particles />}
        {!reduced && <Sparkles count={45} scale={[6, 5, 3]} size={1.2} speed={0.28} color="#70b7ff" opacity={0.38} />}
        <ambientLight intensity={1.1} />
        <Suspense fallback={null}>
          <PortraitAvatar reducedMotion={reduced} />
        </Suspense>
      </Canvas>
      <div className="model-status"><span /> Interactive portrait</div>
    </div>
  );
}
