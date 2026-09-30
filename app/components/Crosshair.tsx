"use client";

import { useMuseumStore } from "../stores/useMuseumStore";

export function Crosshair() {
  const locked = useMuseumStore((s) => s.locked);
  const hoveredId = useMuseumStore((s) => s.hoveredId);
  if (!locked) return null;

  return (
    <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-30">
      <div
        className={`w-1 h-1 rounded-full transition-all duration-200 ${
          hoveredId ? "bg-[#f5f1e8] scale-[2.5]" : "bg-[#1a1a1a]/40"
        }`}
      />
    </div>
  );
}