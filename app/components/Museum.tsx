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
  const floorTex = useSafeTexture("/textures/floor.svg", FLOOR, 8);

  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial
          map={floorTex ?? undefined}
          color={FLOOR}
          roughness={0.28}
          metalness={0.18}
        />
      </mesh>

      {/* Stone-floor joints */}
      {[-8, -4, 0, 4, 8].map((p) => (
        <group key={p}>
          <mesh position={[p, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.018, 20]} />
            <meshStandardMaterial
              color="#171713"
              roughness={0.8}
              metalness={0.05}
              transparent
              opacity={0.42}
            />
          </mesh>
          <mesh position={[0, 0.012, p]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[20, 0.018]} />
            <meshStandardMaterial
              color="#171713"
              roughness={0.8}
              metalness={0.05}
              transparent
              opacity={0.42}
            />
          </mesh>
        </group>
      ))}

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
        <meshStandardMaterial
          color={CEILING}
          roughness={0.82}
          metalness={0.08}
        />
      </mesh>

      {/* Coffered ceiling ribs */}
      {[-6, -3, 0, 3, 6].map((p) => (
        <group key={`ceiling-${p}`}>
          <mesh position={[p, 4.965, 0]} castShadow>
            <boxGeometry args={[0.035, 0.035, 20]} />
            <meshStandardMaterial
              color="#3a342a"
              roughness={0.6}
              metalness={0.25}
            />
          </mesh>
          <mesh position={[0, 4.965, p]} castShadow>
            <boxGeometry args={[20, 0.035, 0.035]} />
            <meshStandardMaterial
              color="#3a342a"
              roughness={0.6}
              metalness={0.25}
            />
          </mesh>
        </group>
      ))}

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

      {/* Wall panel details */}
      {[-7.5, -2.5, 2.5, 7.5].map((x) => (
        <mesh key={`back-pilaster-${x}`} position={[x, 2.5, -9.955]}>
          <boxGeometry args={[0.028, 4.7, 0.025]} />
          <meshStandardMaterial color="#403d35" roughness={0.72} metalness={0.04} />
        </mesh>
      ))}
      {[-7.5, -2.5, 2.5, 7.5].map((x) => (
        <mesh
          key={`front-pilaster-${x}`}
          position={[x, 2.5, 9.955]}
          rotation={[0, Math.PI, 0]}
        >
          <boxGeometry args={[0.028, 4.7, 0.025]} />
          <meshStandardMaterial color="#302e28" roughness={0.72} metalness={0.04} />
        </mesh>
      ))}
      {[-7.5, -2.5, 2.5, 7.5].map((z) => (
        <group key={`side-pilaster-${z}`}>
          <mesh position={[-9.955, 2.5, z]} rotation={[0, Math.PI / 2, 0]}>
            <boxGeometry args={[0.028, 4.7, 0.025]} />
            <meshStandardMaterial color="#302e28" roughness={0.72} metalness={0.04} />
          </mesh>
          <mesh position={[9.955, 2.5, z]} rotation={[0, -Math.PI / 2, 0]}>
            <boxGeometry args={[0.028, 4.7, 0.025]} />
            <meshStandardMaterial color="#302e28" roughness={0.72} metalness={0.04} />
          </mesh>
        </group>
      ))}

      {/* Dado rail and upper wall shadow line */}
      {([
        { position: [0, 0.72, -9.94] as [number, number, number], size: [20, 0.018, 0.025] as [number, number, number] },
        { position: [0, 0.72, 9.94] as [number, number, number], size: [20, 0.018, 0.025] as [number, number, number] },
        { position: [-9.94, 0.72, 0] as [number, number, number], size: [0.025, 0.018, 20] as [number, number, number] },
        { position: [9.94, 0.72, 0] as [number, number, number], size: [0.025, 0.018, 20] as [number, number, number] },
      ]).map((rail, i) => (
        <mesh key={`dado-${i}`} position={rail.position}>
          <boxGeometry args={rail.size} />
          <meshStandardMaterial color="#71624a" roughness={0.48} metalness={0.35} />
        </mesh>
      ))}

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