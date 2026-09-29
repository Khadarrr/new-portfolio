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
  }, [progress, active]);

  if (done) return null;

  return (
    <div
      className={`fixed inset-0 z-60 flex flex-col items-center justify-center bg-linear-to-b from-[#0a0610] to-[#1a0f24] transition-opacity duration-700 ${
        progress === 100 ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <h1 className="text-5xl font-serif text-amber-200 mb-2 tracking-[0.35em]">
        THE GALLERY
      </h1>
      <p className="text-amber-300/50 text-xs tracking-widest uppercase mb-10">
        A walkable portfolio
      </p>
      <div className="w-72 h-0.75 bg-amber-300/20 rounded-full overflow-hidden">
        <div
          className="h-full bg-linear-to-r from-amber-300 to-amber-100 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-4 text-amber-200/60 text-sm tracking-wider tabular-nums">
        {Math.round(progress)}%
      </p>
    </div>
  );
}