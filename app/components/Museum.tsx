"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useSafeTexture } from "../hooks/useSafeTexture";
import { projects } from "../data/projects";

// Professional gallery palette
const WALL_COLOR = "#e8e0d0";       // warm off-white plaster
const WALL_TRIM = "#8b7355";         // wood wainscot
const FLOOR_COLOR = "#b8935a";       // warm oak
const CEILING_COLOR = "#f5f0e6";     // bright ceiling

/* ------------------------------------------------------------------ */
/*  Track spotlight aimed at a painting                                */
/* ------------------------------------------------------------------ */
function TrackSpotlight({
  position,
  target,
  intensity = 12,
  angle = 0.5,
  color = "#fff4dc",
}: {
  position: [number, number, number];
  target: [number, number, number];
  intensity?: number;
  angle?: number;
  color?: string;
}) {
  const targetObj = useMemo(() => {
    const obj = new THREE.Object3D();
    obj.position.set(...target);
    return obj;
  }, [target]);

  return (
    <>
      <primitive object={targetObj} />
      <spotLight
        ref={(r) => {
          if (r) r.target = targetObj;
        }}
        position={position}
        angle={angle}
        penumbra={0.8}
        intensity={intensity}
        distance={10}
        decay={2}
        color={color}
      />
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Ceiling light fixture (visual only — no real light cost)           */
/* ------------------------------------------------------------------ */
function Fixture({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Hanging rod */}
      <mesh position={[0, 0.14, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.28, 8]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.9} roughness={0.3} />
      </mesh>
      {/* Can housing */}
      <mesh>
        <cylinderGeometry args={[0.11, 0.13, 0.16, 16]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.85} roughness={0.35} />
      </mesh>
      {/* Warm bulb (fake emissive) */}
      <mesh position={[0, -0.09, 0]}>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshBasicMaterial color="#ffe8b8" />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Museum                                                             */
/* ------------------------------------------------------------------ */
export function Museum() {
  const floorTex = useSafeTexture("/textures/floor.jpg", "#b8935a", 8);

  // Ceiling track light fixtures — arranged in a grid
  const ceilingFixtures = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (const x of [-6, 0, 6]) {
      for (const z of [-6, 0, 6]) {
        arr.push([x, 4.8, z]);
      }
    }
    return arr;
  }, []);

  return (
    <group>
      {/* ================= FLOOR ================= */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial
          map={floorTex ?? undefined}
          color={FLOOR_COLOR}
          roughness={0.5}
          metalness={0.05}
        />
      </mesh>

      {/* Wood baseboards */}
      {(
        [
          { pos: [0, 0.15, -9.96], rot: [0, 0, 0] },
          { pos: [0, 0.15, 9.96], rot: [0, 0, 0] },
          { pos: [-9.96, 0.15, 0], rot: [0, Math.PI / 2, 0] },
          { pos: [9.96, 0.15, 0], rot: [0, Math.PI / 2, 0] },
        ] as const
      ).map((b, i) => (
        <mesh
          key={i}
          position={b.pos as [number, number, number]}
          rotation={b.rot as [number, number, number]}
        >
          <boxGeometry args={[20, 0.3, 0.08]} />
          <meshStandardMaterial
            color={WALL_TRIM}
            roughness={0.7}
            metalness={0.05}
          />
        </mesh>
      ))}

      {/* ================= CEILING ================= */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 5, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial
          color={CEILING_COLOR}
          roughness={0.95}
          metalness={0.0}
        />
      </mesh>

      {/* ================= WALLS ================= */}
      <mesh position={[0, 2.5, -10]} receiveShadow>
        <planeGeometry args={[20, 5]} />
        <meshStandardMaterial
          color={WALL_COLOR}
          roughness={0.92}
          metalness={0.0}
        />
      </mesh>
      <mesh position={[0, 2.5, 10]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[20, 5]} />
        <meshStandardMaterial color={WALL_COLOR} roughness={0.92} />
      </mesh>
      <mesh position={[-10, 2.5, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[20, 5]} />
        <meshStandardMaterial color={WALL_COLOR} roughness={0.92} />
      </mesh>
      <mesh position={[10, 2.5, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[20, 5]} />
        <meshStandardMaterial color={WALL_COLOR} roughness={0.92} />
      </mesh>

      {/* ================= LIGHTING ================= */}
      {/* Soft warm ambient — the base fill */}
      <ambientLight intensity={0.55} color="#fff4e0" />

      {/* Hemisphere: warm from above, floor-tone from below */}
      <hemisphereLight args={["#fff8ec", "#8b6f4a", 0.55]} />

      {/* Central ceiling light — main illumination */}
      <pointLight
        position={[0, 4.7, 0]}
        intensity={35}
        distance={20}
        decay={2}
        color="#fff4dc"
      />

      {/* Corner fills — keep room evenly lit, no dead zones */}
      <pointLight
        position={[-6, 4.7, -6]}
        intensity={14}
        distance={12}
        decay={2}
        color="#fff4dc"
      />
      <pointLight
        position={[6, 4.7, -6]}
        intensity={14}
        distance={12}
        decay={2}
        color="#fff4dc"
      />
      <pointLight
        position={[-6, 4.7, 6]}
        intensity={12}
        distance={12}
        decay={2}
        color="#fff4dc"
      />
      <pointLight
        position={[6, 4.7, 6]}
        intensity={12}
        distance={12}
        decay={2}
        color="#fff4dc"
      />

      {/* Single shadow-caster for sculpture */}
      <spotLight
        position={[0, 5, 0]}
        angle={0.55}
        penumbra={0.85}
        intensity={30}
        distance={11}
        decay={2}
        color="#fff6e0"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0002}
      />

      {/* ================= CEILING FIXTURES ================= */}
      {ceilingFixtures.map((p, i) => (
        <Fixture key={i} position={p} />
      ))}

      {/* ================= PER-PAINTING TRACK SPOTLIGHTS ================= */}
      {/* Each painting gets a real warm spotlight so it pops like a real museum */}
      {projects.map((project, i) => {
        const isWallX = Math.abs(project.position[0]) > 5;
        const lightPos: [number, number, number] = isWallX
          ? [
              project.position[0] + (project.position[0] > 0 ? -1.4 : 1.4),
              4.5,
              project.position[2],
            ]
          : [
              project.position[0],
              4.5,
              project.position[2] + (project.position[2] > 0 ? -1.4 : 1.4),
            ];

        return (
          <group key={`p-${i}`}>
            {/* Visible fixture above each painting */}
            <mesh position={lightPos}>
              <cylinderGeometry args={[0.08, 0.1, 0.14, 12]} />
              <meshStandardMaterial
                color="#1a1a1a"
                metalness={0.85}
                roughness={0.35}
              />
            </mesh>
            <mesh position={[lightPos[0], lightPos[1] - 0.08, lightPos[2]]}>
              <sphereGeometry args={[0.05, 10, 10]} />
              <meshBasicMaterial color="#fff4dc" />
            </mesh>

            {/* Real spotlight aimed at the painting */}
            <TrackSpotlight
              position={lightPos}
              target={project.position}
              intensity={14}
              angle={0.42}
            />
          </group>
        );
      })}
    </group>
  );
}