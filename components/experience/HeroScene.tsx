"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function HeroObjects({ progress, reduced }: { progress: number; reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const torus = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);
  const orb = useRef<THREE.Mesh>(null);
  const pRef = useRef(progress);
  useEffect(() => { pRef.current = progress; }, [progress]);

  const sparkState = useState(() => new Float32Array(90 * 3));
  const sparkPositions = sparkState[0];
  const setSparkPositions = sparkState[1];
  const sparkInitRef = useRef(false);
  useEffect(() => {
    if (sparkInitRef.current) return;
    sparkInitRef.current = true;
    const arr = new Float32Array(sparkPositions.length);
    for (let i = 0; i < arr.length; i++) {
      arr[i] = Math.random() - 0.5;
    }
    // spread into the hero volume
    for (let i = 0; i < 90; i++) {
      arr[i * 3] *= 9;
      arr[i * 3 + 1] *= 5;
      arr[i * 3 + 2] *= 4;
    }
    setSparkPositions(arr);
  }, [sparkPositions, setSparkPositions]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const p = pRef.current;
    const motion = reduced ? 0 : 1;
    if (group.current) {
      group.current.rotation.y = Math.sin(t * 0.16) * 0.12 * motion + p * 0.18;
      group.current.rotation.x = Math.cos(t * 0.12) * 0.05 * motion;
      group.current.position.y = Math.sin(t * 0.28) * 0.08 * motion;
    }
    if (torus.current) {
      torus.current.rotation.x = 0.55 + t * 0.16 * motion;
      torus.current.rotation.y = 0.25 + t * 0.22 * motion;
      torus.current.position.x = 1.9 + Math.sin(t * 0.25) * 0.15 * motion;
      torus.current.position.y = -0.1 + Math.cos(t * 0.3) * 0.12 * motion;
    }
    if (ring.current) {
      ring.current.rotation.z = t * 0.08 * motion;
      ring.current.rotation.x = 1.1 + Math.sin(t * 0.2) * 0.08 * motion;
    }
    if (orb.current) {
      orb.current.position.x = -2.1 + Math.sin(t * 0.45) * 0.35 * motion;
      orb.current.position.y = 0.8 + Math.cos(t * 0.38) * 0.25 * motion;
      orb.current.position.z = 0.8 + Math.sin(t * 0.3) * 0.2 * motion;
    }
  });

  return (
    <group ref={group}>
      {/* Technique 10-style stretched torus presence */}
      <mesh ref={torus} position={[1.9, -0.1, -0.4]} scale={[1.7, 0.95, 0.55]}>
        <torusGeometry args={[1.25, 0.065, 48, 180]} />
        <meshStandardMaterial color="#d8ab63" metalness={0.72} roughness={0.2} />
      </mesh>
      <mesh ref={ring} position={[1.6, 0.1, -1.1]} scale={[1.2, 1.2, 0.25]}>
        <torusGeometry args={[1.8, 0.012, 20, 140]} />
        <meshBasicMaterial color="#f0e2c8" transparent opacity={0.2} />
      </mesh>
      <mesh ref={orb} position={[-2.1, 0.8, 0.8]}>
        <sphereGeometry args={[0.16, 32, 32]} />
        <meshStandardMaterial color="#f0c46c" emissive="#d89a4a" emissiveIntensity={1.4} roughness={0.25} />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[sparkPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#e8d7b0" size={0.025} transparent opacity={0.7} sizeAttenuation />
      </points>
    </group>
  );
}

export default function HeroScene({ progress, reduced, active = true, mobile = false }: { progress: number; reduced: boolean; active?: boolean; mobile?: boolean }) {
  return (
    <Canvas
      dpr={mobile ? [1, 1.25] : [1, 1.75]}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: !mobile, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 6.2], fov: 45 }}
    >
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 4, 5]} intensity={1.2} color="#fff4da" />
      <pointLight position={[-4, -1, 3]} intensity={0.8} color="#9fb3d8" />
      <pointLight position={[2, 2, 2]} intensity={0.7} color="#e7b86d" />
      <HeroObjects progress={progress} reduced={reduced} />
    </Canvas>
  );
}
