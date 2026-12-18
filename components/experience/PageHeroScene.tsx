"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";

function SceneObjects({ progress, reduced }: { progress: number; reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const torus = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);
  const pRef = useRef(progress);
  useEffect(() => { pRef.current = progress; }, [progress]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const m = reduced ? 0 : 1;
    if (group.current) {
      group.current.rotation.y = Math.sin(t * 0.14) * 0.1 * m + pRef.current * 0.12;
      group.current.rotation.x = Math.cos(t * 0.1) * 0.04 * m;
      group.current.position.y = Math.sin(t * 0.25) * 0.06 * m;
    }
    if (torus.current) {
      torus.current.rotation.x = 0.6 + t * 0.18 * m;
      torus.current.rotation.y = 0.3 + t * 0.2 * m;
    }
    if (ring.current) {
      ring.current.rotation.z = -0.2 + t * 0.07 * m;
      ring.current.rotation.x = 1.1;
    }
  });

  return (
    <group ref={group} position={[2.1, -0.1, 0]}>
      <mesh ref={torus} scale={[1.55, 0.9, 0.5]}>
        <torusGeometry args={[1.25, 0.055, 48, 160]} />
        <meshStandardMaterial color="#d8ab63" metalness={0.72} roughness={0.2} />
      </mesh>
      <mesh ref={ring} position={[-0.3, 0.2, -0.8]} scale={[1.2, 1.2, 0.25]}>
        <torusGeometry args={[1.75, 0.01, 18, 120]} />
        <meshBasicMaterial color="#f0e2c8" transparent opacity={0.18} />
      </mesh>
    </group>
  );
}

export default function PageHeroScene({ progress, reduced, active = true, mobile = false }: { progress: number; reduced: boolean; active?: boolean; mobile?: boolean }) {
  return (
    <Canvas
      dpr={mobile ? [1, 1.2] : [1, 1.5]}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: !mobile, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 6.2], fov: 45 }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 4, 5]} intensity={1.1} color="#fff4da" />
      <pointLight position={[-3, -1, 3]} intensity={0.7} color="#9fb3d8" />
      <SceneObjects progress={progress} reduced={reduced} />
    </Canvas>
  );
}
