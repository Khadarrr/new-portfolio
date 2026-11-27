"use client";

import { RoundedBox } from "@react-three/drei";

const leaves = [
  { position: [-0.42, 2.04, 0.03], rotation: [0, 0, -0.65], scale: [0.09, 0.24, 0.055], color: "#526b48" },
  { position: [0.35, 2.13, 0.02], rotation: [0, 0, 0.58], scale: [0.09, 0.26, 0.055], color: "#617751" },
  { position: [-0.1, 2.55, 0.05], rotation: [0, 0, -0.18], scale: [0.09, 0.27, 0.055], color: "#687b55" },
  { position: [-0.52, 1.82, 0.02], rotation: [0, 0, -0.92], scale: [0.08, 0.21, 0.05], color: "#65764d" },
  { position: [0.49, 1.91, -0.03], rotation: [0, 0, 0.88], scale: [0.08, 0.22, 0.05], color: "#4c6542" },
  { position: [-0.23, 2.28, 0.23], rotation: [0.28, 0, -0.42], scale: [0.08, 0.23, 0.05], color: "#60764d" },
  { position: [0.22, 2.35, -0.2], rotation: [-0.3, 0, 0.4], scale: [0.08, 0.24, 0.05], color: "#4e6643" },
  { position: [-0.43, 2.38, -0.14], rotation: [-0.2, 0, -0.62], scale: [0.08, 0.22, 0.05], color: "#596e49" },
  { position: [0.43, 2.48, 0.12], rotation: [0.2, 0, 0.66], scale: [0.08, 0.24, 0.05], color: "#6b7b56" },
  { position: [0.02, 2.72, -0.08], rotation: [0.12, 0, 0.1], scale: [0.08, 0.22, 0.05], color: "#526b48" },
] as const;

function Plant({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.31, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.35, 0.29, 0.62, 40]} />
        <meshStandardMaterial
          color="#39372f"
          roughness={0.68}
          metalness={0.06}
        />
      </mesh>
      <mesh position={[0, 0.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.345, 0.014, 8, 48]} />
        <meshStandardMaterial color="#9b8051" roughness={0.42} metalness={0.65} />
      </mesh>
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.32, 0.32, 0.02, 32]} />
        <meshStandardMaterial color="#2a1a10" roughness={1} />
      </mesh>
      <mesh position={[0, 1.38, 0]} castShadow>
        <cylinderGeometry args={[0.025, 0.055, 1.55, 10]} />
        <meshStandardMaterial color="#604b35" roughness={0.88} />
      </mesh>
      <mesh position={[-0.06, 1.73, 0]} rotation={[0, 0, -0.55]} castShadow>
        <cylinderGeometry args={[0.012, 0.035, 0.98, 8]} />
        <meshStandardMaterial color="#604b35" roughness={0.88} />
      </mesh>
      <mesh position={[0.06, 1.78, 0.03]} rotation={[0, 0, 0.58]} castShadow>
        <cylinderGeometry args={[0.012, 0.035, 1.02, 8]} />
        <meshStandardMaterial color="#604b35" roughness={0.88} />
      </mesh>
      <mesh position={[0, 1.78, -0.04]} rotation={[-0.58, 0, 0]} castShadow>
        <cylinderGeometry args={[0.012, 0.032, 0.9, 8]} />
        <meshStandardMaterial color="#604b35" roughness={0.88} />
      </mesh>
      {leaves.map((leaf, index) => (
        <mesh
          key={index}
          position={leaf.position}
          rotation={leaf.rotation}
          scale={leaf.scale}
          castShadow
        >
          <sphereGeometry args={[1, 12, 10]} />
          <meshStandardMaterial color={leaf.color} roughness={0.82} />
        </mesh>
      ))}
    </group>
  );
}

function Column({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.17, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.31, 0.35, 0.3, 40]} />
        <meshStandardMaterial color="#9c917b" roughness={0.78} />
      </mesh>
      <mesh position={[0, 2.48, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.19, 0.23, 4.25, 40]} />
        <meshStandardMaterial color="#b1a58d" roughness={0.8} />
      </mesh>
      <mesh position={[0, 4.68, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.25, 0.28, 0.18, 40]} />
        <meshStandardMaterial color="#9c917b" roughness={0.78} />
      </mesh>
      {[0.36, 4.58].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[y < 1 ? 0.25 : 0.22, 0.012, 8, 40]} />
          <meshStandardMaterial color="#8f7547" roughness={0.42} metalness={0.62} />
        </mesh>
      ))}
    </group>
  );
}

function Bench({
  position,
  rotation = 0,
}: {
  position: [number, number, number];
  rotation?: number;
}) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <RoundedBox
        args={[2.1, 0.14, 0.66]}
        radius={0.065}
        smoothness={5}
        position={[0, 0.47, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#302b23" roughness={0.7} />
      </RoundedBox>
      <RoundedBox
        args={[1.96, 0.055, 0.54]}
        radius={0.05}
        smoothness={5}
        position={[0, 0.565, 0]}
        castShadow
      >
        <meshStandardMaterial color="#494133" roughness={0.84} />
      </RoundedBox>
      <RoundedBox
        args={[1.82, 0.055, 0.48]}
        radius={0.02}
        smoothness={3}
        position={[0, 0.365, 0]}
      >
        <meshStandardMaterial color="#806740" roughness={0.44} metalness={0.58} />
      </RoundedBox>
      {[
        [-0.82, -0.18],
        [0.82, -0.18],
        [-0.82, 0.18],
        [0.82, 0.18],
      ].map(([x, z]) => (
        <group
          key={`${x}-${z}`}
          position={[x, 0.18, z]}
          rotation={[z > 0 ? 0.1 : -0.1, 0, x > 0 ? -0.08 : 0.08]}
        >
          <mesh castShadow>
            <cylinderGeometry args={[0.035, 0.05, 0.36, 12]} />
            <meshStandardMaterial color="#292720" roughness={0.4} metalness={0.55} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function Decorations() {
  return (
    <group>
      <Plant position={[-9, 0, -9]} />
      <Plant position={[9, 0, -9]} />
      <Plant position={[-9, 0, 9]} />
      <Plant position={[9, 0, 9]} />
      <Column position={[-8.5, 0, -8.5]} />
      <Column position={[8.5, 0, -8.5]} />
      <Column position={[-8.5, 0, 8.5]} />
      <Column position={[8.5, 0, 8.5]} />

      <Bench position={[0, 0, 3]} rotation={Math.PI} />
      <Bench position={[3, 0, 0]} rotation={-Math.PI / 2} />
      <Bench position={[-3, 0, 0]} rotation={Math.PI / 2} />
    </group>
  );
}