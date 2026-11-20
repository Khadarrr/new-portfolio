"use client";

/* eslint-disable react-hooks/immutability */
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Dust({ count = 60 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { geo, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    let seed = 9182;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (random() - 0.5) * 18;
      positions[i * 3 + 1] = random() * 4.5 + 0.3;
      positions[i * 3 + 2] = (random() - 0.5) * 18;
      speeds[i] = random() * 0.015 + 0.003;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return { geo: g, speeds };
  }, [count]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    const pos = geo.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] += speeds[i] * delta * 60 * 0.02;
      if (pos[i * 3 + 1] > 4.9) pos[i * 3 + 1] = 0.1;
    }
    geo.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} geometry={geo}>
      <pointsMaterial
        size={0.025}
        color="#fff8e8"
        transparent
        opacity={0.18}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}