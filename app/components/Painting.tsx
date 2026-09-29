"use client";

import { useState, useEffect } from "react";
import { ThreeEvent } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";
import { Project } from "../data/projects";
import { useMuseumStore } from "../stores/useMuseumStore";

/* ------------------------------------------------------------------ */
/*  Direct texture loader                                              */
/* ------------------------------------------------------------------ */
function useImageTexture(
  url: string,
  fallbackColor: string,
  title: string
): THREE.Texture {
  const [texture, setTexture] = useState<THREE.Texture>(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 340;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = fallbackColor;
    ctx.fillRect(0, 0, 512, 340);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 32px Georgia, serif";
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
      (err) => {
        console.warn("[Painting] failed to load:", url, err);
      }
    );

    return () => {
      cancelled = true;
    };
  }, [url]);

  return texture;
}

/* ------------------------------------------------------------------ */
/*  Painting with small title plaque above                             */
/* ------------------------------------------------------------------ */
export function Painting({ project }: { project: Project }) {
  const [hovered, setHovered] = useState(false);
  const texture = useImageTexture(
    project.image,
    project.accent,
    project.title
  );

  const setHoveredId = useMuseumStore((s) => s.setHovered);
  const setSelected = useMuseumStore((s) => s.setSelected);
  const locked = useMuseumStore((s) => s.locked);

  const [w, h] = project.size;

  return (
    <group position={project.position} rotation={project.rotation}>
      {/* Outer wood frame */}
      <mesh position={[0, 0, -0.08]} castShadow>
        <boxGeometry args={[w + 0.6, h + 0.6, 0.14]} />
        <meshStandardMaterial
          color="#4a3520"
          roughness={0.6}
          metalness={0.05}
        />
      </mesh>

      {/* Gold inner frame */}
      <mesh position={[0, 0, -0.03]}>
        <boxGeometry args={[w + 0.32, h + 0.32, 0.06]} />
        <meshStandardMaterial
          color="#c9a86a"
          roughness={0.35}
          metalness={0.8}
        />
      </mesh>

      {/* Off-white mat */}
      <mesh position={[0, 0, 0.008]}>
        <planeGeometry args={[w + 0.16, h + 0.16]} />
        <meshStandardMaterial
          color="#fbf8f0"
          roughness={0.95}
          metalness={0.0}
        />
      </mesh>

      {/* Artwork */}
      <mesh
        position={[0, 0, 0.02]}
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

      {/* Hover accent glow */}
      {hovered && (
        <pointLight
          position={[0, 0, 1.5]}
          intensity={4}
          distance={5}
          decay={2}
          color={project.accent}
        />
      )}

      {/* Small plaque — right above the painting */}
      <group position={[0, h / 2 + 0.55, 0.08]}>
        <mesh>
          <planeGeometry args={[w * 0.55, 0.32]} />
          <meshStandardMaterial
            color="#b8935a"
            metalness={0.9}
            roughness={0.28}
          />
        </mesh>

        <mesh position={[0, 0, 0.006]}>
          <planeGeometry args={[w * 0.5, 0.26]} />
          <meshStandardMaterial color="#1a1408" roughness={0.6} />
        </mesh>

        <Text
          position={[0, 0, 0.012]}
          fontSize={0.085}
          color="#f0d896"
          anchorX="center"
          anchorY="middle"
          maxWidth={w * 0.46}
          textAlign="center"
          letterSpacing={0.03}
          outlineWidth={0.001}
          outlineColor="#000000"
        >
          {project.title}
        </Text>

        {hovered && (
          <mesh position={[0, 0, 0.001]}>
            <planeGeometry args={[w * 0.55, 0.32]} />
            <meshBasicMaterial
              color={project.accent}
              transparent
              opacity={0.25}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        )}
      </group>
    </group>
  );
}