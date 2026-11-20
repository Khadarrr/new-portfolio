"use client";

const leaves = [
  { position: [-0.42, 2.04, 0.03], rotation: [0, 0, -0.65], scale: [0.14, 0.27, 0.1], color: "#526b48" },
  { position: [0.35, 2.13, 0.02], rotation: [0, 0, 0.58], scale: [0.15, 0.3, 0.11], color: "#617751" },
  { position: [-0.1, 2.55, 0.05], rotation: [0, 0, -0.18], scale: [0.15, 0.31, 0.11], color: "#687b55" },
  { position: [-0.52, 1.82, 0.02], rotation: [0, 0, -0.92], scale: [0.13, 0.24, 0.1], color: "#65764d" },
  { position: [0.49, 1.91, -0.03], rotation: [0, 0, 0.88], scale: [0.14, 0.25, 0.1], color: "#4c6542" },
  { position: [-0.23, 2.28, 0.23], rotation: [0.28, 0, -0.42], scale: [0.14, 0.27, 0.1], color: "#60764d" },
  { position: [0.22, 2.35, -0.2], rotation: [-0.3, 0, 0.4], scale: [0.13, 0.28, 0.1], color: "#4e6643" },
  { position: [-0.43, 2.38, -0.14], rotation: [-0.2, 0, -0.62], scale: [0.13, 0.25, 0.1], color: "#596e49" },
  { position: [0.43, 2.48, 0.12], rotation: [0.2, 0, 0.66], scale: [0.14, 0.28, 0.1], color: "#6b7b56" },
  { position: [0.02, 2.72, -0.08], rotation: [0.12, 0, 0.1], scale: [0.14, 0.25, 0.1], color: "#526b48" },
] as const;

function Plant({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.31, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.37, 0.29, 0.62, 32]} />
        <meshStandardMaterial
          color="#48443b"
          roughness={0.48}
          metalness={0.12}
        />
      </mesh>
      <mesh position={[0, 0.09, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.31, 0.018, 8, 40]} />
        <meshStandardMaterial color="#9b8051" roughness={0.42} metalness={0.65} />
      </mesh>
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.34, 0.34, 0.025, 32]} />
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
        <cylinderGeometry args={[0.32, 0.36, 0.34, 32]} />
        <meshStandardMaterial color="#a99d84" roughness={0.72} />
      </mesh>
      <mesh position={[0, 2.48, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.19, 0.25, 4.25, 32]} />
        <meshStandardMaterial color="#b7aa8f" roughness={0.76} />
      </mesh>
      <mesh position={[0, 4.68, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.28, 0.28, 0.16, 32]} />
        <meshStandardMaterial color="#a99d84" roughness={0.72} />
      </mesh>
      {[0.36, 4.58].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[y < 1 ? 0.26 : 0.22, 0.018, 8, 32]} />
          <meshStandardMaterial color="#9b8051" roughness={0.42} metalness={0.65} />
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
      {/* Seat cushion */}
      <mesh position={[0, 0.46, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 0.14, 0.7]} />
        <meshStandardMaterial
          color="#3a2a1a"
          roughness={0.75}
          metalness={0.02}
        />
      </mesh>
      {/* Legs */}
      {[
        [-0.9, -0.2],
        [0.9, -0.2],
        [-0.9, 0.2],
        [0.9, 0.2],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.22, z]} castShadow>
          <boxGeometry args={[0.08, 0.44, 0.08]} />
          <meshStandardMaterial
            color="#1a1410"
            roughness={0.6}
            metalness={0.3}
          />
        </mesh>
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

      {/* Benches facing the center */}
      <Bench position={[0, 0, 3]} rotation={Math.PI} />
      <Bench position={[3, 0, 0]} rotation={-Math.PI / 2} />
      <Bench position={[-3, 0, 0]} rotation={Math.PI / 2} />
    </group>
  );
}