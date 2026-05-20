"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Points, PointMaterial } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function CoreOrb() {
  const meshRef = useRef();
  useFrame(({ clock, mouse }) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.25;
    meshRef.current.rotation.x = mouse.y * 0.25;
    meshRef.current.position.x = mouse.x * 0.25;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.8}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.25, 8]} />
        <MeshDistortMaterial color="#00e5ff" emissive="#3b82f6" emissiveIntensity={1.2} distort={0.25} speed={2} roughness={0.1} metalness={0.5} />
      </mesh>
    </Float>
  );
}

function OrbitParticles() {
  const ref = useRef();
  const points = new Float32Array(3000);
  for (let i = 0; i < points.length; i += 3) {
    const r = 3 + Math.random() * 3;
    const t = Math.random() * Math.PI * 2;
    points[i] = Math.cos(t) * r;
    points[i + 1] = (Math.random() - 0.5) * 2.5;
    points[i + 2] = Math.sin(t) * r;
  }
  useFrame(() => ref.current && (ref.current.rotation.y += 0.001));

  return (
    <Points ref={ref} positions={points} stride={3} frustumCulled>
      <PointMaterial color="#67e8f9" size={0.015} sizeAttenuation depthWrite={false} transparent opacity={0.8} />
    </Points>
  );
}

export default function AICore() {
  return (
    <div className="h-[60vh] w-full">
      <Canvas camera={{ position: [0, 0, 5], fov: 55 }}>
        <color attach="background" args={["#05070d"]} />
        <fog attach="fog" args={["#05070d", 5, 14]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[4, 2, 5]} color={new THREE.Color("#00e5ff")} intensity={18} distance={20} />
        <CoreOrb />
        <OrbitParticles />
      </Canvas>
    </div>
  );
}
