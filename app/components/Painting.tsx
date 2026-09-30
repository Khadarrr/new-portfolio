"use client";

import { useState, useEffect } from "react";
import { ThreeEvent } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";
import { Project } from "../data/projects";
import { useMuseumStore } from "../stores/useMuseumStore";

function useImageTexture(url: string, title: string): THREE.Texture {
  const [texture, setTexture] = useState<THREE.Texture>(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 340;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#e8e2d4";
    ctx.fillRect(0, 0, 512, 340);
    ctx.fillStyle = "#1a1a1a";
    ctx.font = "300 24px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(title, 256, 170);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  });

  useEffect(() => {
    let cancelled = false;
    const loader = new THREE.TextureLoader();
    loader.load(
      url,
      (loaded) => {
        if (cancelled) return;
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.anisotropy = 8;
        loaded.needsUpdate = true;
        setTexture(loaded);
      },
      undefined,
      () => {}
    );
    return () => {
      cancelled = true;
    };
  }, [url]);

  return texture;
}

export function Painting({ project }: { project: Project }) {
  const [hovered, setHovered] = useState(false);
  const texture = useImageTexture(project.image, project.title);

  const setHoveredId = useMuseumStore((s) => s.setHovered);
  const setSelected = useMuseumStore((s) => s.setSelected);
  const locked = useMuseumStore((s) => s.locked);

  const [w, h] = project.size;

  return (
    <group position={project.position} rotation={project.rotation}>
      {/* Frame */}
      <mesh position={[0, 0, -0.05]} castShadow>
        <boxGeometry args={[w + 0.4, h + 0.4, 0.08]} />
        <meshStandardMaterial
          color="#0f0f0f"
          roughness={0.7}
          metalness={0.1}
        />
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
          if (!locked) return;
          setSelected(project);
          document.exitPointerLock?.();
        }}
      >
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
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