"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";

function Pencil({ position, rotation }: { position: [number, number, number]; rotation: [number, number, number] }) {
  const ref = useRef<Group>(null);
  useFrame((state) => { if (ref.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) ref.current.rotation.z = rotation[2] + Math.sin(state.clock.elapsedTime * 0.55 + position[0]) * 0.06; });
  return <group ref={ref} position={position} rotation={rotation}><mesh><cylinderGeometry args={[0.08, 0.08, 2.75, 8]} /><meshStandardMaterial color="#C7A07A" roughness={0.48} /></mesh><mesh position={[0, 1.48, 0]} rotation={[0, 0, Math.PI]}><coneGeometry args={[0.12, 0.33, 8]} /><meshStandardMaterial color="#391E10" /></mesh><mesh position={[0, -1.43, 0]}><cylinderGeometry args={[0.09, 0.09, 0.16, 8]} /><meshStandardMaterial color="#734128" /></mesh></group>;
}
function Brush() {
  return <group position={[1.45, -0.05, 0]} rotation={[0.1, 0.22, -0.63]}><mesh><cylinderGeometry args={[0.1, 0.12, 2.9, 12]} /><meshStandardMaterial color="#734128" roughness={0.35} /></mesh><mesh position={[0, 1.64, 0]}><cylinderGeometry args={[0.13, 0.15, 0.45, 12]} /><meshStandardMaterial color="#C7A07A" metalness={0.28} /></mesh><mesh position={[0, 2.02, 0]}><coneGeometry args={[0.25, 0.5, 16]} /><meshStandardMaterial color="#391E10" roughness={1} /></mesh></group>;
}
function Charcoal() { return <mesh position={[-1.8, -0.9, -.2]} rotation={[0.05, -.2, .42]}><boxGeometry args={[0.42, 2.15, 0.32]} /><meshStandardMaterial color="#201510" roughness={1} /></mesh>; }

export default function ArtToolsScene() {
  return <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 7], fov: 38 }} gl={{ antialias: true, alpha: true }}>
    <ambientLight intensity={1.4} color="#FDFCE8" /><directionalLight position={[3, 4, 4]} intensity={2.1} color="#F0B978" /><pointLight position={[-3, -1, 2]} intensity={1.25} color="#734128" />
    <Pencil position={[-.5, .2, 0]} rotation={[0.1, .15, -.36]} /><Brush /><Charcoal />
  </Canvas>;
}
