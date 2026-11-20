"use client";

import { useState, useEffect } from "react";
import { Text } from "@react-three/drei";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/*  Portrait texture loader                                            */
/* ------------------------------------------------------------------ */
function usePortraitTexture(url: string): THREE.Texture | null {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let cancelled = false;
    let portrait: THREE.Texture | null = null;
    const loader = new THREE.TextureLoader();

    loader.load(
      url,
      (loaded) => {
        if (cancelled) {
          loaded.dispose();
          return;
        }
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.anisotropy = 16;
        loaded.magFilter = THREE.LinearFilter;
        loaded.minFilter = THREE.LinearMipmapLinearFilter;
        loaded.generateMipmaps = true;
        loaded.needsUpdate = true;
        portrait = loaded;
        setTexture(loaded);
      },
      undefined,
      () => {
        if (!cancelled) {
          console.warn(`Unable to load portrait image from ${url}.`);
        }
      }
    );

    return () => {
      cancelled = true;
      portrait?.dispose();
    };
  }, [url]);

  return texture;
}

/* ------------------------------------------------------------------ */
/*  AboutWall                                                          */
/* ------------------------------------------------------------------ */
type AboutWallProps = {
  name?: string;
  role?: string;
  bio?: string;
  location?: string;
  portraitUrl?: string;
};

export function AboutWall({
  name = "Khadar Hashi",
  role = "Developer · Designer",
  bio = "I build interactive experiences for the web. Currently working across 3D, AI, and design systems.",
  location = "Oslo, Norway",
  portraitUrl = "/projects/portrait.jpg",
}: AboutWallProps) {
  const texture = usePortraitTexture(portraitUrl);

  // Wall at z = +10. Group placed at 9.98 and rotated 180° so the portrait
  // and text face inward (towards the room).
  const WALL_Z = 9.98;

  return (
    <group position={[0, 2.4, WALL_Z]} rotation={[0, Math.PI, 0]}>
      {/* ============================================================ */}
      {/*  PORTRAIT — FLOATING SHADOW-BOX FRAME                        */}
      {/* ============================================================ */}
      <group position={[-3.2, 0, 0]}>
        {/* Deep shadow cast behind the exhibit */}
        <mesh position={[0.08, -0.08, -0.12]}>
          <planeGeometry args={[2.54, 2.94]} />
          <meshBasicMaterial color="#090909" transparent opacity={0.48} />
        </mesh>

        {/* --- Four hairline bronze bars forming the frame --- */}

        {/* Top bar */}
        <mesh position={[0, 1.36, 0]} castShadow>
          <boxGeometry args={[2.42, 0.055, 0.075]} />
          <meshStandardMaterial
            color="#80683f"
            metalness={0.72}
            roughness={0.28}
          />
        </mesh>

        {/* Bottom bar */}
        <mesh position={[0, -1.36, 0]} castShadow>
          <boxGeometry args={[2.42, 0.055, 0.075]} />
          <meshStandardMaterial
            color="#80683f"
            metalness={0.72}
            roughness={0.28}
          />
        </mesh>

        {/* Left bar */}
        <mesh position={[-1.19, 0, 0]} castShadow>
          <boxGeometry args={[0.055, 2.78, 0.075]} />
          <meshStandardMaterial
            color="#80683f"
            metalness={0.72}
            roughness={0.28}
          />
        </mesh>

        {/* Right bar */}
        <mesh position={[1.19, 0, 0]} castShadow>
          <boxGeometry args={[0.055, 2.78, 0.075]} />
          <meshStandardMaterial
            color="#80683f"
            metalness={0.72}
            roughness={0.28}
          />
        </mesh>

        {/* Inner dark reveal */}
        <mesh position={[0, 0, -0.01]}>
          <planeGeometry args={[2.3, 2.68]} />
          <meshStandardMaterial color="#171713" roughness={0.62} metalness={0.12} />
        </mesh>

        {/* --- Cream mat behind the portrait --- */}
        <mesh position={[0, 0, -0.005]}>
          <planeGeometry args={[2.26, 2.64]} />
          <meshStandardMaterial
            color="#f5f1e8"
            roughness={0.95}
            metalness={0}
          />
        </mesh>

        {/* --- Portrait --- */}
        {texture ? (
          <mesh position={[0, 0, 0.01]} renderOrder={1}>
            <planeGeometry args={[2.02, 2.56]} />
            <meshBasicMaterial
              map={texture}
              toneMapped={false}
              color="#fffaf0"
            />
          </mesh>
        ) : (
          <mesh position={[0, 0, 0.01]}>
            <planeGeometry args={[2.02, 2.56]} />
            <meshStandardMaterial color="#26241f" roughness={0.88} />
          </mesh>
        )}

        {/* --- Ceiling-mounted fixture --- */}
        <mesh position={[0, 1.85, 0.6]}>
          <cylinderGeometry args={[0.06, 0.08, 0.15, 12]} />
          <meshStandardMaterial
            color="#0f0d0a"
            metalness={0.5}
            roughness={0.6}
          />
        </mesh>

        {/* Emissive bulb */}
        <mesh position={[0, 1.75, 0.6]}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshBasicMaterial color="#fff4dc" />
        </mesh>

        {/* Spotlight on the portrait */}
        <pointLight
          position={[0, 0.5, 1.2]}
          intensity={12}
          distance={5}
          decay={1.6}
          color="#fff4dc"
        />
      </group>

      {/* ============================================================ */}
      {/*  NAME + ROLE LABEL UNDER PORTRAIT                            */}
      {/* ============================================================ */}
      <group position={[-3.2, -1.9, 0.02]}>
        {/* Bronze rule */}
        <mesh position={[-0.94, 0, 0]}>
          <planeGeometry args={[0.022, 0.28]} />
          <meshBasicMaterial color="#8a6b3a" />
        </mesh>

        {/* Name */}
        <Text
          position={[-0.82, 0.075, 0]}
          fontSize={0.13}
          color="#f0eadb"
          anchorX="left"
          anchorY="middle"
        >
          {name}
        </Text>

        {/* Role */}
        <Text
          position={[-0.82, -0.065, 0]}
          fontSize={0.055}
          color="#b69a62"
          anchorX="left"
          anchorY="middle"
          letterSpacing={0.12}
        >
          {role.toUpperCase()}
        </Text>
      </group>

      {/* ============================================================ */}
      {/*  BIO TEXT (right side of wall)                               */}
      {/* ============================================================ */}
      <group position={[3.2, 0, 0.02]}>
        {/* Bronze hairline above */}
        <mesh position={[-1.5, 0.86, 0]}>
          <planeGeometry args={[0.72, 0.012]} />
          <meshBasicMaterial color="#8a6b3a" />
        </mesh>

        {/* Mono label */}
        <Text
          position={[-1.5, 0.62, 0]}
          fontSize={0.075}
          color="#b69a62"
          anchorX="left"
          anchorY="middle"
          letterSpacing={0.34}
        >
          ABOUT
        </Text>

        {/* Serif heading */}
        <Text
          position={[-1.5, 0.28, 0]}
          fontSize={0.205}
          color="#f0eadb"
          anchorX="left"
          anchorY="middle"
          maxWidth={2.6}
          lineHeight={1.1}
        >
          {"A small\npractice."}
        </Text>

        {/* Bio paragraph */}
        <Text
          position={[-1.5, -0.5, 0]}
          fontSize={0.082}
          color="#c9bea4"
          anchorX="left"
          anchorY="top"
          maxWidth={2.8}
          lineHeight={1.7}
        >
          {bio}
        </Text>

        {/* Location footer */}
        <Text
          position={[-1.5, -1.55, 0]}
          fontSize={0.062}
          color="#b69a62"
          anchorX="left"
          anchorY="middle"
          letterSpacing={0.18}
        >
          {location.toUpperCase()}
        </Text>

        {/* Bronze underline */}
        <mesh position={[-0.85, -1.68, 0]}>
          <planeGeometry args={[1.3, 0.005]} />
          <meshBasicMaterial color="#8a6b3a" transparent opacity={0.5} />
        </mesh>
      </group>

      {/* ============================================================ */}
      {/*  WALL LIGHTING                                               */}
      {/* ============================================================ */}
      {/* Broad wash across the wall */}
      <pointLight
        position={[0, 1.6, 1.6]}
        intensity={34}
        distance={10}
        decay={1.45}
        color="#fff4dc"
      />

      {/* Focused light on the portrait */}
      <pointLight
        position={[-3.2, 2.2, 1.8]}
        intensity={14}
        distance={5}
        decay={1.35}
        color="#fff4dc"
      />

      {/* Soft light on the bio text */}
      <pointLight
        position={[3.2, 1.8, 1.8]}
        intensity={12}
        distance={5.5}
        decay={1.4}
        color="#fff4dc"
      />
    </group>
  );
}