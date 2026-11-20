"use client";

import { useState, useEffect } from "react";
import { ThreeEvent } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";
import { Project } from "../data/projects";
import { useMuseumStore } from "../stores/useMuseumStore";

function createArtworkFallback(title: string): THREE.Texture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 680;
  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Unable to create a canvas context for artwork fallback.");
  }
  context.fillStyle = "#e8e2d4";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#1a1a1a";
  context.font = "300 48px Georgia, serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(title, canvas.width / 2, canvas.height / 2);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function useImageTexture(url: string, title: string): THREE.Texture | null {
  const [texture, setTexture] = useState<THREE.Texture | null>(() =>
    typeof document === "undefined" ? null : createArtworkFallback(title)
  );
  useEffect(() => {
    let cancelled = false;

    const loader = new THREE.TextureLoader();
    loader.load(
      url,
      (loaded) => {
        if (cancelled) return;
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.anisotropy = 16;
        loaded.magFilter = THREE.LinearFilter;
        loaded.minFilter = THREE.LinearMipmapLinearFilter;
        loaded.generateMipmaps = true;
        loaded.needsUpdate = true;
        setTexture(loaded);
      },
      undefined,
      () => {
        if (!cancelled) {
          console.warn(`Unable to load artwork "${title}" from ${url}.`);
        }
      }
    );
    return () => {
      cancelled = true;
    };
  }, [url, title]);

  return texture;
}

export function Painting({ project }: { project: Project }) {
  const [hovered, setHovered] = useState(false);
  const texture = useImageTexture(project.image, project.title);

  const setHoveredId = useMuseumStore((s) => s.setHovered);
  const setSelected = useMuseumStore((s) => s.setSelected);
  const locked = useMuseumStore((s) => s.locked);
  const paused = useMuseumStore((s) => s.paused);
  const hasEntered = useMuseumStore((s) => s.hasEntered);

  const [w, h] = project.size;

  return (
    <group position={project.position} rotation={project.rotation}>
      {/* Outer shadow and deep frame */}
      <mesh position={[0, 0, -0.09]} castShadow>
        <boxGeometry args={[w + 0.48, h + 0.48, 0.12]} />
        <meshStandardMaterial
          color="#090909"
          roughness={0.64}
          metalness={0.12}
        />
      </mesh>
      <mesh position={[0, 0, -0.05]} castShadow>
        <boxGeometry args={[w + 0.4, h + 0.4, 0.08]} />
        <meshStandardMaterial
          color="#171713"
          roughness={0.44}
          metalness={0.24}
        />
      </mesh>

      {/* Thin brass reveal around the frame */}
      <mesh position={[0, h / 2 + 0.2, -0.005]}>
        <boxGeometry args={[w + 0.44, 0.018, 0.025]} />
        <meshStandardMaterial color="#75613e" roughness={0.38} metalness={0.7} />
      </mesh>
      <mesh position={[0, -h / 2 - 0.2, -0.005]}>
        <boxGeometry args={[w + 0.44, 0.018, 0.025]} />
        <meshStandardMaterial color="#75613e" roughness={0.38} metalness={0.7} />
      </mesh>

      {/* Matte border (between frame and image) */}
      <mesh position={[0, 0, 0.001]}>
        <planeGeometry args={[w + 0.24, h + 0.24]} />
        <meshStandardMaterial color="#f5f1e8" roughness={0.95} />
      </mesh>

      {/* Artwork — slightly brighter emissive so it "glows" under the light */}
      <mesh
        position={[0, 0, 0.008]}
        onPointerOver={(e: ThreeEvent<PointerEvent>) => {
          e.stopPropagation();
          if (!locked) return;
          setHovered(true);
          setHoveredId(project.id);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          setHoveredId(null);
          document.body.style.cursor = "default";
        }}
        onClick={(e) => {
          e.stopPropagation();
          if (!hasEntered || paused) return;
          setSelected(project);
          document.exitPointerLock?.();
        }}
      >
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial map={texture ?? undefined} toneMapped={false} />
      </mesh>

      {/* Hover ring — subtle blood-red frame that appears on hover */}
      {/* Hover — thin blood-red outline hugging the frame edge */}
{hovered && (
  <lineSegments position={[0, 0, 0.03]}>
    <edgesGeometry
      args={[new THREE.PlaneGeometry(w + 0.42, h + 0.42)]}
    />
    <lineBasicMaterial color="#8b1e1e" linewidth={2} />
  </lineSegments>
)}  

      {/* Wall label — plaque above the painting */}
      <group position={[0, h / 2 + 0.45, 0.02]}>
        {/* Plaque background — brighter cream, sits on the wall */}
        <mesh>
          <planeGeometry args={[0.55, 0.14]} />
          <meshStandardMaterial
            color="#f5f1e8"
            roughness={0.8}
            emissive="#f5f1e8"
            emissiveIntensity={0.15}
          />
        </mesh>

        {/* Bronze hairline under the plaque */}
        <mesh position={[0, -0.09, 0]}>
          <planeGeometry args={[0.55, 0.008]} />
          <meshBasicMaterial color="#8a6b3a" />
        </mesh>

        {/* Title text — brighter, deeper contrast */}
        <Text
          position={[0, 0.015, 0.005]}
          fontSize={0.062}
          color="#1a1a1a"
          anchorX="center"
          anchorY="middle"
          maxWidth={0.48}
          textAlign="center"
        >
          {project.title}
        </Text>

        {/* Year — small, muted */}
        <Text
          position={[0, -0.045, 0.005]}
          fontSize={0.032}
          color="#5c5546"
          anchorX="center"
          anchorY="middle"
        >
          {project.year}
        </Text>
      </group>
    </group>
  );
}