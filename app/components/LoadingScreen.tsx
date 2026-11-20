"use client";

import { useProgress } from "@react-three/drei";
import { useEffect, useState } from "react";

export function LoadingScreen() {
  const { progress, active } = useProgress();
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (progress === 100 && !active) {
      const t = setTimeout(() => setDone(true), 400);
      return () => clearTimeout(t);
    }
    if (progress === 0 && !active) {
      const t = setTimeout(() => setDone(true), 2200);
      return () => clearTimeout(t);
    }
  }, [progress, active]);

  if (done) return null;

  return (
    <div
      className={`fixed inset-0 z-60 flex flex-col items-center justify-center bg-[#f5f1e8] transition-opacity duration-700 ${
        progress === 100 ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <p className="text-[10px] tracking-[0.35em] uppercase text-[#1a1a1a]/50 mb-6 enter-rise">
        Khadar Hashi
      </p>
      <h1 className="text-4xl font-serif font-light text-[#0f0f0f] mb-8 tracking-tight enter-rise-delay">
        The Gallery
      </h1>

      <div className="w-56 h-px bg-[#1a1a1a]/15 overflow-hidden">
        <div
          className="h-full bg-[#0f0f0f] transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="mt-6 text-[#1a1a1a]/40 text-[10px] tabular-nums tracking-[0.3em] uppercase">
        {Math.round(progress)}%
      </p>
    </div>
  );
}