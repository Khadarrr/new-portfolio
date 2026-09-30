"use client";

import { useMuseumStore } from "../stores/useMuseumStore";
import { projects } from "../data/projects";

export function InteractionPrompt() {
  const hoveredId = useMuseumStore((s) => s.hoveredId);
  const locked = useMuseumStore((s) => s.locked);
  const project = projects.find((p) => p.id === hoveredId);
 
  if (!locked || !project) return null;

  return (
    <div className="fixed bottom-28 left-1/2 -translate-x-1/2 z-30 pointer-events-none animate-[fadeIn_0.2s_ease-out]">
      <div className="px-5 py-2.5 bg-[#0f0f0f]/90 backdrop-blur-md flex items-center gap-3">
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#f5f1e8]">
          {project.title}
        </span>
        <span className="w-px h-3 bg-[#f5f1e8]/30" />
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#f5f1e8]/60">
          Click
        </span>
      </div>
    </div>
  );
}