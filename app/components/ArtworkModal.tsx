"use client";

import { useMuseumStore } from "../stores/useMuseumStore";

export function ArtworkModal() {
  const project = useMuseumStore((s) => s.selected);
  const setSelected = useMuseumStore((s) => s.setSelected);
  const setPaused = useMuseumStore((s) => s.setPaused);

  if (!project) return null;

  const close = () => {
    setSelected(null);
    setPaused(true); 
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0f0f0f]/95 p-4 animate-[fadeIn_0.3s_ease-out]"
      onClick={close}
    >
      <div
        className="relative max-w-4xl w-full bg-[#f5f1e8] p-10 md:p-14"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={close}
          className="absolute top-6 right-6 text-[#1a1a1a]/50 hover:text-[#1a1a1a] text-lg w-8 h-8 flex items-center justify-center"
          aria-label="Close"
        >
          ✕
        </button>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="bg-[#0f0f0f] p-3">
            <img
              src={project.image}
              alt={project.title}
              className="w-full block"
            />
          </div>

          <div>
            <p className="text-[10px] tracking-[0.35em] uppercase text-[#1a1a1a]/50 mb-4">
              {project.year}
            </p>

            <h2 className="text-3xl font-serif font-light text-[#0f0f0f] mb-6 tracking-tight">
              {project.title}
            </h2>

            <div className="w-8 h-px bg-[#1a1a1a]/30 mb-8" />

            <p className="text-[#1a1a1a]/75 text-sm leading-loose mb-8 font-light">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-x-4 gap-y-2 mb-10">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-[10px] tracking-[0.2em] uppercase text-[#1a1a1a]/60"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-3 bg-[#0f0f0f] text-[#f5f1e8] text-xs tracking-[0.25em] uppercase hover:bg-[#1a1a1a] transition"
              >
                Open →
              </a>
              <button
                onClick={close}
                className="px-8 py-3 text-xs tracking-[0.25em] uppercase text-[#1a1a1a]/50 hover:text-[#1a1a1a] transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}