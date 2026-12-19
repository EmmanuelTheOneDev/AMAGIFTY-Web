"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Image as DreiImage } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

type PieceDef = {
  pos: [number, number, number];
  rot: [number, number, number];
  scale: [number, number];
  explode: [number, number, number];
  img: string;
};

function ExplodedAssembly({ progress, reduced }: { progress: number; reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const torus = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);


  const pieces = useMemo<PieceDef[]>(
    () => [
      { pos: [0, 0.1, 0], rot: [0, 0, 0], scale: [2.1, 2.9], explode: [0, 0.2, 1.1], img: "/media/portfolio/posters/tex/L12-poster.webp" },
      { pos: [-1.35, 0.45, 0.45], rot: [0, 0.28, -0.05], scale: [1.0, 1.45], explode: [-2.2, 1.1, 1.9], img: "/media/portfolio/posters/tex/P03-poster.webp" },
      { pos: [1.3, -0.2, 0.35], rot: [0, -0.26, 0.04], scale: [1.0, 1.4], explode: [2.3, -1.0, 1.7], img: "/media/portfolio/posters/tex/L01-poster.webp" },
      { pos: [0.15, -1.15, 0.55], rot: [0.12, 0.08, 0.02], scale: [1.15, 0.78], explode: [0.4, -2.0, 2.0], img: "/media/portfolio/posters/tex/L07-poster.webp" },
    ],
    []
  );

  const progressRef = useRef(progress);
  useEffect(() => { progressRef.current = progress; }, [progress]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    // Assemble as user scrolls into/through hero. Start slightly assembled so it's visible immediately.
    const raw = progressRef.current;
    const p = reduced ? 1 : Math.min(1, Math.max(0, 0.18 + raw * 1.1));
    const e = 1 - p; // exploded amount

    if (group.current) {
      const idle = reduced ? 0 : 1;
      group.current.rotation.y = Math.sin(t * 0.18) * 0.07 * idle + e * 0.28;
      group.current.rotation.x = Math.sin(t * 0.12) * 0.03 * idle - e * 0.08;
      group.current.position.y = Math.sin(t * 0.32) * 0.05 * idle;
      group.current.position.x = 0.75 + e * 0.35;
    }
    if (torus.current) {
      torus.current.rotation.x = 0.35 + t * (reduced ? 0 : 0.14);
      torus.current.rotation.y = 0.18 + t * (reduced ? 0 : 0.2);
      torus.current.position.z = -0.55 - e * 1.4;
      torus.current.position.y = 0.1 + Math.sin(t * 0.4) * (reduced ? 0 : 0.06);
    }
    if (ring2.current) {
      ring2.current.rotation.x = -0.4 + t * (reduced ? 0 : 0.08);
      ring2.current.rotation.z = t * (reduced ? 0 : 0.06);
    }

    const children = group.current?.children ?? [];
    let pi = 0;
    for (const child of children) {
      const userData = child.userData as { piece?: boolean } | undefined;
      if (!userData?.piece) continue;
      const piece = pieces[pi++];
      if (!piece) continue;
      child.position.set(
        piece.pos[0] + piece.explode[0] * e,
        piece.pos[1] + piece.explode[1] * e,
        piece.pos[2] + piece.explode[2] * e
      );
      child.rotation.set(
        piece.rot[0] + e * 0.45 * (pi % 2 ? 1 : -1),
        piece.rot[1] + e * 0.7 * (pi % 2 ? -1 : 1),
        piece.rot[2] + e * 0.18
      );
    }
  });

  return (
    <group ref={group} position={[0.75, -0.05, 0]}>
      {pieces.map((piece, i) => (
        <group key={i} userData={{ piece: true }}>
          {/* photo plane */}
          <DreiImage url={piece.img} scale={[piece.scale[0], piece.scale[1]]} toneMapped={false} transparent opacity={0.96} />
          {/* frame */}
          <mesh position={[0, 0, -0.02]}>
            <planeGeometry args={[piece.scale[0] + 0.1, piece.scale[1] + 0.1]} />
            <meshBasicMaterial color="#e9dcc2" transparent opacity={0.18} />
          </mesh>
          {/* back */}
          <mesh position={[0, 0, -0.03]}>
            <planeGeometry args={[piece.scale[0] + 0.1, piece.scale[1] + 0.1]} />
            <meshBasicMaterial color="#1a1b20" transparent opacity={0.5} />
          </mesh>
        </group>
      ))}

      {/* Technique 10: stretched TorusGeometry - real 3D torus with non-uniform scale */}
      <mesh ref={torus} position={[0.15, 0.1, -0.55]} scale={[1.9, 1.0, 0.55]}>
        <torusGeometry args={[1.15, 0.06, 40, 160]} />
        <meshStandardMaterial color="#d4a95a" metalness={0.72} roughness={0.22} envMapIntensity={0.8} />
      </mesh>

      {/* accent ring */}
      <mesh ref={ring2} position={[-0.35, -0.25, -0.15]} scale={[0.72, 1.3, 0.42]} rotation={[0.5, 0.2, 0]}>
        <torusGeometry args={[1.45, 0.016, 24, 140]} />
        <meshBasicMaterial color="#f0e2c8" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

export default function ExperienceScene({ progress, reduced, active = true, mobile = false }: { progress: number; reduced: boolean; active?: boolean; mobile?: boolean }) {
  return (
    <Canvas
      dpr={mobile ? [1, 1.25] : [1, 1.75]}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: !mobile, alpha: false, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 6.6], fov: 45 }}
    >
      <color attach="background" args={["#141518"]} />
      <fog attach="fog" args={["#141518", 6.5, 15]} />
      <ambientLight intensity={0.72} />
      <directionalLight position={[4, 5, 4]} intensity={1.25} color="#fff5df" />
      <pointLight position={[-4, -2, 3]} intensity={0.75} color="#9fb3d8" />
      <pointLight position={[3, 1, 2]} intensity={0.55} color="#e7b86d" />
      <ExplodedAssembly progress={progress} reduced={reduced} />
    </Canvas>
  );
}
