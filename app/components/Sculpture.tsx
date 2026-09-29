"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, Float } from "@react-three/drei";
import * as THREE from "three";

export function Sculpture({ name = "YOUR NAME" }: { name?: string }) {
  const knotRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (knotRef.current) {
      knotRef.current.rotation.x = t * 0.25;
      knotRef.current.rotation.y = t * 0.35;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = t * 0.5;
    }
  });

  return (
    <group position={[0, 1.2, 0]}>
      {/* Pedestal base */}
      <mesh position={[0, -1.15, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.9, 0.35, 1.9]} />
        <meshStandardMaterial
          color="#f0ead8"
          roughness={0.55}
          metalness={0.05}
        />
      </mesh>
      {/* Pedestal column */}
      <mesh position={[0, -0.72, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.72, 0.88, 0.55, 40]} />
        <meshStandardMaterial
          color="#e8dfc8"
          roughness={0.5}
          metalness={0.05}
        />
      </mesh>
      {/* Base cap */}
      <mesh position={[0, -0.42, 0]} castShadow>
        <cylinderGeometry args={[0.78, 0.72, 0.06, 40]} />
        <meshStandardMaterial
          color="#d4c8a8"
          roughness={0.55}
          metalness={0.1}
        />
      </mesh>

      {/* Floating torus knot — the artwork */}
      <Float speed={1.1} rotationIntensity={0.25} floatIntensity={0.4}>
        <mesh ref={knotRef} castShadow>
          <torusKnotGeometry args={[0.5, 0.15, 180, 24]} />
          <meshStandardMaterial
            color="#c9a86a"
            metalness={0.92}
            roughness={0.18}
            emissive="#3a2a08"
            emissiveIntensity={0.15}
          />
        </mesh>
      </Float>

      {/* Inner accent sphere */}
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[0.14, 1]} />
        <meshStandardMaterial
          color="#e8dcc4"
          metalness={0.5}
          roughness={0.4}
        />
      </mesh>

      {/* Name label */}
      <Html
        position={[0, 1.9, 0]}
        center
        distanceFactor={6}
        style={{
          fontFamily: "Georgia, serif",
          fontSize: "48px",
          color: "#3a2a18",
          letterSpacing: "0.2em",
          textShadow: "0 2px 12px rgba(255,255,255,0.8)",
          whiteSpace: "nowrap",
          pointerEvents: "none",
          userSelect: "none",
          fontWeight: "bold",
        }}
      >
        {name}
      </Html>

      {/* Small dedicated spotlight from above (real light) */}
      <spotLight
        position={[0, 3.8, 0]}
        angle={0.5}
        penumbra={0.9}
        intensity={22}
        distance={7}
        decay={2}
        color="#fff6e0"
      />
    </group>
  );
}