"use client";

function Plant({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Ceramic pot */}
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.26, 0.2, 0.44, 24]} />
        <meshStandardMaterial
          color="#d8cbb0"
          roughness={0.65}
          metalness={0.02}
        />
      </mesh>
      {/* Soil */}
      <mesh position={[0, 0.44, 0]}>
        <circleGeometry args={[0.24, 24]} />
        <meshStandardMaterial color="#2a1a10" roughness={1} />
      </mesh>
      {/* Foliage */}
      <mesh position={[0, 0.72, 0]} castShadow>
        <icosahedronGeometry args={[0.38, 1]} />
        <meshStandardMaterial
          color="#3d5c3d"
          roughness={0.9}
          flatShading
        />
      </mesh>
      <mesh position={[0.15, 0.9, 0.08]} castShadow>
        <icosahedronGeometry args={[0.26, 1]} />
        <meshStandardMaterial
          color="#4a6b4a"
          roughness={0.9}
          flatShading
        />
      </mesh>
    </group>
  );
}

function Column({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.75, 0.3, 0.75]} />
        <meshStandardMaterial color="#e8e0d0" roughness={0.7} />
      </mesh>
      <mesh position={[0, 2.4, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.28, 0.32, 4.5, 32]} />
        <meshStandardMaterial color="#efe8d8" roughness={0.72} />
      </mesh>
      <mesh position={[0, 4.75, 0]} castShadow>
        <boxGeometry args={[0.75, 0.35, 0.75]} />
        <meshStandardMaterial color="#e8e0d0" roughness={0.7} />
      </mesh>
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

function Stanchion({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.9, 16]} />
        <meshStandardMaterial
          color="#8a6a3a"
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>
      <mesh position={[0, 0.92, 0]} castShadow>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial
          color="#8a6a3a"
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>
      {/* Rope between stanchions — just visual cylinders */}
      <mesh position={[0, 0.82, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.015, 0.015, 0.02, 8]} />
        <meshStandardMaterial color="#6a2a2a" roughness={0.9} />
      </mesh>
    </group>
  );
}

export function Decorations() {
  return (
    <group>
      {/* Corner plants */}
      <Plant position={[-9, 0, -9]} />
      <Plant position={[9, 0, -9]} />
      <Plant position={[-9, 0, 9]} />
      <Plant position={[9, 0, 9]} />

      {/* Corner columns */}
      <Column position={[-8.5, 0, -8.5]} />
      <Column position={[8.5, 0, -8.5]} />
      <Column position={[-8.5, 0, 8.5]} />
      <Column position={[8.5, 0, 8.5]} />

      {/* Benches facing the center */}
      <Bench position={[0, 0, 3]} rotation={Math.PI} />
      <Bench position={[3, 0, 0]} rotation={-Math.PI / 2} />
      <Bench position={[-3, 0, 0]} rotation={Math.PI / 2} />

      {/* Velvet rope around sculpture */}
      {([
        [-2.2, 0, -2.2],
        [2.2, 0, -2.2],
        [-2.2, 0, 2.2],
        [2.2, 0, 2.2],
      ] as [number, number, number][]).map((p, i) => (
        <Stanchion key={i} position={p} />
      ))}
    </group>
  );
}