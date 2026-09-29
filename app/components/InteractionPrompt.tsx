"use client";

import { useMuseumStore } from "../stores/useMuseumStore";
import { projects } from "../data/projects";

export function InteractionPrompt() {
  const hoveredId = useMuseumStore((s) => s.hoveredId);
  const locked = useMuseumStore((s) => s.locked);
  const project = projects.find((p) => p.id === hoveredId);
  if (!locked || !project) return null;

  return (
    <div className="fixed bottom-32 left-1/2 -translate-x-1/2 z-30 pointer-events-none animate-[fadeIn_0.2s_ease-out]">
      <div className="px-5 py-3 rounded-full bg-black/70 backdrop-blur-md border border-amber-300/40 text-amber-100 flex items-center gap-3">
        <span className="text-xs uppercase tracking-widest text-amber-300/80">
          {project.title}
        </span>
        <span className="w-px h-4 bg-amber-300/30" />
        <span className="text-sm flex items-center gap-2">
          <kbd className="px-2 py-0.5 bg-amber-300/10 border border-amber-300/30 rounded text-xs">
            Click
          </kbd>
          to view
        </span>
      </div>
    </div>
  );
}