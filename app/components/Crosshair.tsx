"use client";

import { useMuseumStore } from "../stores/useMuseumStore";

export function Crosshair() {
  const locked = useMuseumStore((s) => s.locked);
  const hoveredId = useMuseumStore((s) => s.hoveredId);
  if (!locked) return null;

  return (
    <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-30">
      <div
        className={`w-2 h-2 rounded-full border transition-all duration-200 ${
          hoveredId
            ? "border-amber-300 scale-[1.8] bg-amber-300/30 shadow-[0_0_12px_rgba(252,211,77,0.9)]"
            : "border-white/70"
        }`}
      />
    </div>
  );
}