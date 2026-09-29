"use client";

import { useEffect, useState } from "react";
import * as THREE from "three";

export function useSafeTexture(
  url: string,
  fallbackColor = "#6b4b2f",
  repeat = 1
) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let alive = true;
    const loader = new THREE.TextureLoader();

    const makeFallback = () => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 256;
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = fallbackColor;
      ctx.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 600; i++) {
        ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.06})`;
        ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
      }
      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeat, repeat);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      return tex;
    };

    loader.load(
      url,
      (tex) => {
        if (!alive) return;
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(repeat, repeat);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        setTexture(tex);
      },
      undefined,
      () => {
        if (!alive) return;
        setTexture(makeFallback());
      }
    );

    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url, repeat]);

  return texture;
}

export function useProjectTexture(
  url: string,
  title: string,
  accent: string
) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let alive = true;
    const loader = new THREE.TextureLoader();

    const makePlaceholder = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 340;
      const ctx = canvas.getContext("2d")!;

      const g = ctx.createLinearGradient(0, 0, 512, 340);
      g.addColorStop(0, accent);
      g.addColorStop(0.5, "#1a0f24");
      g.addColorStop(1, "#0b0812");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 512, 340);

      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.lineWidth = 1;
      for (let x = 0; x <= 512; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 340);
        ctx.stroke();
      }

      ctx.fillStyle = "#f5d78a";
      ctx.font = "bold 42px Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.shadowColor = accent;
      ctx.shadowBlur = 24;
      ctx.fillText(title, 256, 170);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      return tex;
    };

    loader.load(
      url,
      (tex) => {
        if (!alive) return;
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        setTexture(tex);
      },
      undefined,
      () => {
        if (!alive) return;
        setTexture(makePlaceholder());
      }
    );

    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url]);

  return texture;
}