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
    let activeTexture: THREE.Texture | null = null;
    const loader = new THREE.TextureLoader();

    const makeFallback = () => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 512;
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = fallbackColor;
      ctx.fillRect(0, 0, 512, 512);
      let seed = 481516;
      const random = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };
      for (let i = 0; i < 1400; i++) {
        const shade = random() > 0.5 ? 255 : 0;
        ctx.fillStyle = `rgba(${shade},${shade},${shade},${random() * 0.035})`;
        const size = random() * 3 + 1;
        ctx.fillRect(random() * 512, random() * 512, size, size);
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
        if (!alive) {
          tex.dispose();
          return;
        }
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(repeat, repeat);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        activeTexture = tex;
        setTexture(tex);
      },
      undefined,
      () => {
        if (!alive) return;
        console.warn(`Unable to load gallery texture from ${url}; using a procedural fallback.`);
        activeTexture = makeFallback();
        setTexture(activeTexture);
      }
    );

    return () => {
      alive = false;
      activeTexture?.dispose();
    };
  }, [fallbackColor, repeat, url]);

  return texture;
}