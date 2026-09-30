"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { useSafeTexture } from "../hooks/useSafeTexture";
import { projects } from "../data/projects";

const CONCRETE = "#26241f";
const CONCRETE_DARK = "#1a1815";
const FLOOR = "#3a342a";
const CEILING = "#1a1815";

function Spot({
  position,
  target,
  intensity = 55,
  angle = 0.5,
}: {
  position: [number, number, number];
  target: [number, number, number];
  intensity?: number;
  angle?: number;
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
        penumbra={0.65}
        intensity={intensity}
        distance={11}
        decay={1.6}
        color="#fff4dc"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0003}
      />
    </>
  );
}

export function Museum() {
  const floorTex = useSafeTexture("/textures/floor.jpg", FLOOR, 6);

  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial
          map={floorTex ?? undefined}
          color={FLOOR}
          roughness={0.35}
          metalness={0.15}
        />
      </mesh>

      {/* Bronze baseboard */}
      {(
        [
          { pos: [0, 0.02, -9.98], rot: [0, 0, 0] },
          { pos: [0, 0.02, 9.98], rot: [0, 0, 0] },
          { pos: [-9.98, 0.02, 0], rot: [0, Math.PI / 2, 0] },
          { pos: [9.98, 0.02, 0], rot: [0, Math.PI / 2, 0] },
        ] as const
      ).map((b, i) => (
        <mesh
          key={i}
          position={b.pos as [number, number, number]}
          rotation={b.rot as [number, number, number]}
        >
          <boxGeometry args={[20, 0.03, 0.02]} />
          <meshStandardMaterial
            color="#8a6b3a"
            metalness={0.6}
            roughness={0.5}
          />
        </mesh>
      ))}

      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 5, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color={CEILING} roughness={0.95} />
      </mesh>

      {/* Walls */}
      <mesh position={[0, 2.5, -10]} receiveShadow>
        <planeGeometry args={[20, 5]} />
        <meshStandardMaterial color={CONCRETE} roughness={0.95} />
      </mesh>
      <mesh position={[0, 2.5, 10]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[20, 5]} />
        <meshStandardMaterial color={CONCRETE_DARK} roughness={0.95} />
      </mesh>
      <mesh position={[-10, 2.5, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[20, 5]} />
        <meshStandardMaterial color={CONCRETE_DARK} roughness={0.95} />
      </mesh>
      <mesh position={[10, 2.5, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[20, 5]} />
        <meshStandardMaterial color={CONCRETE_DARK} roughness={0.95} />
      </mesh>

      {/* ============ LIGHTING ============ */}

      {/* Global ambient — brighter than before so nothing is pitch black */}
      <ambientLight intensity={0.35} color="#c9bda0" />
      <hemisphereLight args={["#4a4232", "#0f0d0a", 0.45]} />

      {/* Center overhead — a bit stronger */}
      <pointLight
        position={[0, 4.5, 0]}
        intensity={28}
        distance={16}
        decay={2}
        color="#fff4dc"
      />

      {/* Corner fills — soften the room, keep dark corners still dark */}
      {([
        [-6, 4.5, -6],
        [6, 4.5, -6],
        [-6, 4.5, 6],
        [6, 4.5, 6],
      ] as [number, number, number][]).map((p, i) => (
        <pointLight
          key={i}
          position={p}
          intensity={10}
          distance={12}
          decay={2}
          color="#fff4dc"
        />
      ))}

      {/* Per-painting: spotlight + label fill */}
      {projects.map((project, i) => {
        const isWallX = Math.abs(project.position[0]) > 5;
        const lightPos: [number, number, number] = isWallX
          ? [
              project.position[0] + (project.position[0] > 0 ? -1.6 : 1.6),
              4.5,
              project.position[2],
            ]
          : [
              project.position[0],
              4.5,
              project.position[2] + (project.position[2] > 0 ? -1.6 : 1.6),
            ];

        // Label is 0.45 above the painting's top edge in Painting.tsx
        const labelPos: [number, number, number] = [
          project.position[0],
          project.position[1] + project.size[1] / 2 + 0.45,
          project.position[2],
        ];

        return (
          <group key={`spot-${i}`}>
            {/* Fixture housing */}
            <mesh position={lightPos}>
              <cylinderGeometry args={[0.06, 0.08, 0.15, 12]} />
              <meshStandardMaterial
                color="#0f0d0a"
                metalness={0.5}
                roughness={0.6}
              />
            </mesh>

            {/* Emissive bulb */}
            <mesh position={[lightPos[0], lightPos[1] - 0.12, lightPos[2]]}>
              <sphereGeometry args={[0.035, 8, 8]} />
              <meshBasicMaterial color="#fff4dc" />
            </mesh>

            {/* Main spotlight — casts the big pool of light */}
            <Spot position={lightPos} target={project.position} />

            {/* Soft fill from directly in front of the painting —
                this is what makes the image feel "lit up" rather than dim */}
            <pointLight
              position={[
                project.position[0],
                project.position[1] + 0.3,
                project.position[2] +
                  (Math.abs(project.position[2]) > 5 ? 1.5 : 0),
              ]}
              intensity={7}
              distance={4}
              decay={1.5}
              color="#fff4dc"
            />

            {/* Dedicated tiny light on the label so the title is readable */}
            <pointLight
              position={[
                labelPos[0],
                labelPos[1] + 0.35,
                labelPos[2] + (Math.abs(labelPos[2]) > 5 ? 0.35 : 0),
              ]}
              intensity={3}
              distance={1.6}
              decay={1.4}
              color="#fff8e8"
            />
          </group>
        );
      })}
    </group>
  );
}