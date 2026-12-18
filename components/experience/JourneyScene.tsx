"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

function PathFollower({ progress, reduced }: { progress: number; reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const bead = useRef<THREE.Mesh>(null);
  const lineRef = useRef<THREE.Line>(null);
  const trailRef = useRef<THREE.Line>(null);
  const progressRef = useRef(progress);
  useEffect(() => { progressRef.current = progress; }, [progress]);

  // Technique 11: CatmullRomCurve3 passing through authored 3D points associated with sections
  const curve = useMemo(() => {
    return new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-2.8, 1.6, -0.8),  // opening
        new THREE.Vector3(-1.2, 0.8, 0.2),   // moments
        new THREE.Vector3(0.4, 0.2, -0.1),   // orbit
        new THREE.Vector3(1.4, -0.4, 0.4),   // journey mid
        new THREE.Vector3(0.6, -1.2, -0.2),  // collection
        new THREE.Vector3(2.4, -1.8, 0.6),   // cta
      ],
      false,
      "catmullrom",
      0.45
    );
  }, []);

  const { fullGeom, points } = useMemo(() => {
    const pts = curve.getPoints(220);
    const geom = new THREE.BufferGeometry().setFromPoints(pts);
    return { fullGeom: geom, points: pts };
  }, [curve]);

  const smoothRef = useRef(0);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const target = reduced ? 0.5 : Math.min(0.999, Math.max(0.001, progressRef.current));
    // slightly faster catch-up so the story feels responsive
    smoothRef.current += (target - smoothRef.current) * (reduced ? 1 : 0.12);
    const p = Math.min(0.999, Math.max(0.001, smoothRef.current));
    const pt = curve.getPointAt(p);
    const tangent = curve.getTangentAt(p);

    if (bead.current) {
      bead.current.position.copy(pt);
      const pulse = 1 + Math.sin(t * 2.2) * (reduced ? 0 : 0.08);
      bead.current.scale.setScalar(pulse);
    }
    if (group.current && !reduced) {
      group.current.rotation.y = Math.sin(t * 0.08) * 0.08;
    }

    // Update trail line to show path traveled so far
    if (trailRef.current) {
      const count = Math.max(2, Math.floor(p * (points.length - 1)));
      const trailPts = points.slice(0, count);
      trailRef.current.geometry.dispose();
      trailRef.current.geometry = new THREE.BufferGeometry().setFromPoints(trailPts);
    }

    // gentle camera drift
    state.camera.position.x = Math.sin(t * 0.1) * 0.15 + pt.x * 0.05;
    state.camera.position.y = Math.cos(t * 0.08) * 0.08 + pt.y * 0.05;
    state.camera.lookAt(pt.x * 0.2, pt.y * 0.2, 0);
  });

  return (
    <group ref={group}>
      {/* full path (dim) */}
      <primitive object={new THREE.Line(fullGeom, new THREE.LineBasicMaterial({ color: "#8a7a60", transparent: true, opacity: 0.22 }))} />
      {/* traveled trail (brighter) */}
      <line ref={trailRef as any}>
        <bufferGeometry />
        <lineBasicMaterial color="#e2b86a" transparent opacity={0.85} />
      </line>
      {/* section anchor markers */}
      {[0, 0.22, 0.45, 0.7, 1].map((s, i) => {
        const pt = curve.getPointAt(s === 1 ? 0.999 : s);
        return (
          <mesh key={i} position={pt}>
            <sphereGeometry args={[0.035, 16, 16]} />
            <meshBasicMaterial color="#e9dcc2" transparent opacity={0.7} />
          </mesh>
        );
      })}
      {/* follower bead */}
      <mesh ref={bead}>
        <sphereGeometry args={[0.09, 28, 28]} />
        <meshStandardMaterial color="#f0c46c" emissive="#dea04a" emissiveIntensity={1.2} metalness={0.3} roughness={0.25} />
      </mesh>
      <pointLight position={[0, 0, 0]} intensity={0.6} color="#f0c46c" distance={3} />
      {/* small companion ring around bead */}
      <mesh ref={lineRef as any} visible={false} />
    </group>
  );
}

export default function JourneyScene({ progress, reduced }: { progress: number; reduced: boolean }) {
  return (
    <Canvas dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }} camera={{ position: [0, 0, 5.5], fov: 50 }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 3]} intensity={0.8} color="#fff3db" />
      <PathFollower progress={progress} reduced={reduced} />
    </Canvas>
  );
}
