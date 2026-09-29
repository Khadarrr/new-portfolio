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
      className="fixed inset-0 z-70 flex items-center justify-center bg-black/85 backdrop-blur-lg p-4 animate-[fadeIn_0.3s_ease-out]"
      onClick={close}
    >
      <div
        className="relative max-w-5xl w-full rounded-2xl border border-amber-300/30 bg-linear-to-br from-neutral-950/95 to-[#1a0f24]/95 p-8"
        onClick={(e) => e.stopPropagation()}
        style={{ boxShadow: `0 0 80px -20px ${project.accent}80` }}
      >
        <button
          onClick={close}
          className="absolute top-4 right-4 text-amber-200 hover:text-amber-100 text-2xl w-10 h-10 rounded-full hover:bg-white/10 transition"
          aria-label="Close"
        >
          ✕
        </button>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative">
            <div
              className="absolute -inset-2 rounded-xl blur-2xl opacity-40"
              style={{ background: project.accent }}
            />
            <img
              src={project.image}
              alt={project.title}
              className="relative rounded-lg border-4 border-amber-900/60 shadow-2xl w-full"
            />
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-amber-300/70 mb-2">
              {project.year}
            </p>
            <h2 className="text-4xl font-serif text-amber-100 mb-4">
              {project.title}
            </h2>
            <p className="text-neutral-300 mb-6 leading-relaxed">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs px-3 py-1 rounded-full bg-amber-300/10 text-amber-200 border border-amber-300/30"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="flex gap-3">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 rounded-full bg-amber-300 text-black font-semibold hover:bg-amber-200 transition"
              >
                View Project →
              </a>
              <button
                onClick={close}
                className="px-6 py-3 rounded-full border border-amber-300/30 text-amber-200 hover:bg-amber-300/10 transition"
              >
                Back to Gallery
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}