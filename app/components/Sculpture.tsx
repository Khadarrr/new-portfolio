"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

function makeRisingArc(phase: number, reach: number, height: number) {
  const points = Array.from({ length: 36 }, (_, index) => {
    const t = index / 35;
    const angle = phase + t * 0.82;
    const radius = 0.2 + reach * Math.sin(Math.PI * t) ** 0.82;
    return new THREE.Vector3(
      Math.cos(angle) * radius,
      -0.86 + height * t + Math.sin(Math.PI * t) * 0.12,
      Math.sin(angle) * radius
    );
  });
  const curve = new THREE.CatmullRomCurve3(points, false, "catmullrom", 0.45);
  return new THREE.TubeGeometry(curve, 160, 0.062, 16, false);
}

export function Sculpture({ name = "YOUR NAME" }: { name?: string }) {
  const sculptureRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const elapsedRef = useRef(0);
  const reduceMotionRef = useRef(false);
  const arcs = useMemo(
    () => [
      { geometry: makeRisingArc(0, 0.82, 1.9), color: "#d4ad67" },
      {
        geometry: makeRisingArc((Math.PI * 2) / 3, 0.68, 1.72),
        color: "#e7dcc3",
      },
      {
        geometry: makeRisingArc((Math.PI * 4) / 3, 0.78, 1.82),
        color: "#9f7842",
      },
    ],
    []
  );

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      reduceMotionRef.current = preference.matches;
    };
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useFrame((_, delta) => {
    elapsedRef.current += Math.min(delta, 0.05);
    const time = elapsedRef.current;
    if (sculptureRef.current) {
      sculptureRef.current.position.y = reduceMotionRef.current
        ? 0.76
        : 0.76 + Math.sin(time * 0.62) * 0.08;
      sculptureRef.current.rotation.y = reduceMotionRef.current ? 0 : time * 0.16;
      sculptureRef.current.rotation.z = reduceMotionRef.current
        ? 0
        : Math.sin(time * 0.34) * 0.045;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y = reduceMotionRef.current ? 0 : -time * 0.24;
      coreRef.current.rotation.x = reduceMotionRef.current ? 0 : time * 0.12;
    }
  });

  return (
    <group position={[0, 1.2, 0]}>
      {/* Floor-set gallery medallion */}
      <mesh position={[0, -1.188, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.42, 1.48, 128]} />
        <meshBasicMaterial color="#a58754" transparent opacity={0.55} />
      </mesh>
      <mesh position={[0, -1.19, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.52, 1.545, 128]} />
        <meshBasicMaterial color="#29251d" transparent opacity={0.72} />
      </mesh>

      {/* Sculpted dark-stone plinth with fine brass reveals */}
      <mesh position={[0, -1.08, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.12, 1.2, 0.28, 96]} />
        <meshStandardMaterial color="#25231e" roughness={0.32} metalness={0.16} />
      </mesh>
      <mesh position={[0, -0.91, 0]} castShadow>
        <cylinderGeometry args={[1.13, 1.13, 0.025, 96]} />
        <meshStandardMaterial color="#a7864c" roughness={0.27} metalness={0.78} />
      </mesh>
      <mesh position={[0, -0.66, 0]}>
        <cylinderGeometry args={[0.72, 0.88, 0.48, 96]} />
        <meshStandardMaterial color="#ded5c0" roughness={0.38} metalness={0.06} />
      </mesh>
      <mesh position={[0, -0.405, 0]} castShadow>
        <cylinderGeometry args={[0.78, 0.74, 0.045, 96]} />
        <meshStandardMaterial color="#8f7547" roughness={0.3} metalness={0.72} />
      </mesh>
      <mesh position={[0, -0.37, 0]} castShadow>
        <cylinderGeometry args={[0.76, 0.76, 0.035, 96]} />
        <meshStandardMaterial color="#eee6d4" roughness={0.34} metalness={0.08} />
      </mesh>

      {/* Three rising metal arcs frame a luminous floating core. */}
      <group ref={sculptureRef}>
        {arcs.map(({ geometry, color }, index) => (
          <mesh key={index} geometry={geometry}>
            <meshStandardMaterial
              color={color}
              metalness={0.58}
              roughness={0.25}
              emissive={index === 1 ? "#433821" : "#573a15"}
              emissiveIntensity={0.1}
            />
          </mesh>
        ))}

        <mesh ref={coreRef}>
          <sphereGeometry args={[0.34, 48, 40]} />
          <meshPhysicalMaterial
            color="#e9c77f"
            metalness={0.34}
            roughness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.14}
            emissive="#b47b2b"
            emissiveIntensity={0.2}
          />
        </mesh>
        <pointLight position={[0, 0, 0]} intensity={1.6} distance={2.2} color="#f4d28d" />
      </group>

      {/* Discreet engraved exhibit plaque */}
      <group position={[0, -0.77, 0.91]}>
        <mesh>
          <planeGeometry args={[1, 0.22]} />
          <meshStandardMaterial color="#25231e" roughness={0.35} metalness={0.3} />
        </mesh>
        <mesh position={[0, 0.103, 0.004]}>
          <planeGeometry args={[0.94, 0.006]} />
          <meshBasicMaterial color="#b3975c" />
        </mesh>
        <Text
          position={[0, 0.035, 0.008]}
          fontSize={0.052}
          color="#f0e5ce"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.13}
        >
          {name.toUpperCase()}
        </Text>
        <Text
          position={[0, -0.052, 0.008]}
          fontSize={0.028}
          color="#b9a274"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.16}
        >
          DIGITAL CRAFT · 2026
        </Text>
      </group>

      <spotLight
        position={[0, 3.8, 0]}
        angle={0.4}
        penumbra={0.88}
        intensity={30}
        distance={8}
        decay={2}
        color="#fff4d8"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0002}
      />
      <pointLight
        position={[0, 1.65, 0]}
        intensity={5}
        distance={4.5}
        decay={1.8}
        color="#e5c27a"
      />
    </group>
  );
}
