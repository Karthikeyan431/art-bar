"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";

function FloatingFrame() {
  const frame = useRef<Group>(null);
  useFrame((state) => {
    if (!frame.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    frame.current.rotation.y += (state.pointer.x * 0.14 - frame.current.rotation.y) * 0.025;
    frame.current.rotation.x += (-state.pointer.y * 0.06 - frame.current.rotation.x) * 0.025;
  });
  useFrame((state) => { if (frame.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) frame.current.position.y = Math.sin(state.clock.elapsedTime * 0.72) * 0.09; });
  return <group ref={frame} rotation={[-0.03, -0.24, 0.055]}>
      <mesh castShadow receiveShadow><boxGeometry args={[4.05, 5.15, 0.26]} /><meshStandardMaterial color="#391E10" roughness={0.42} metalness={0.04} /></mesh>
      <mesh position={[0, 0, 0.18]} castShadow><boxGeometry args={[3.65, 4.74, 0.3]} /><meshStandardMaterial color="#C7A07A" roughness={0.68} /></mesh>
      <mesh position={[0, 0, 0.35]} receiveShadow><planeGeometry args={[3.35, 4.42]} /><meshStandardMaterial color="#E2CEB1" roughness={0.95} /></mesh>
    </group>;
}

export default function HeroPortraitScene() {
  return <Canvas dpr={[1, 1.5]} shadows camera={{ position: [0, 0, 8], fov: 38 }} gl={{ antialias: true, alpha: true }}>
    <ambientLight intensity={1.2} color="#FDFCE8" />
    <directionalLight position={[3, 5, 4]} intensity={2.6} color="#F1C28E" castShadow />
    <directionalLight position={[-4, 0, 1]} intensity={1.1} color="#C7A07A" />
    <FloatingFrame />
  </Canvas>;
}
