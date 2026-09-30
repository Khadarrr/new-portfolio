"use client";

import { useMuseumStore } from "../stores/useMuseumStore";

export function PauseMenu() {
  const paused = useMuseumStore((s) => s.paused);
  const selected = useMuseumStore((s) => s.selected);
  const locked = useMuseumStore((s) => s.locked);
  const audioEnabled = useMuseumStore((s) => s.audioEnabled);
  const setPaused = useMuseumStore((s) => s.setPaused);
  const toggleAudio = useMuseumStore((s) => s.toggleAudio);

  if (!paused || selected || locked) return null;

  const resume = () => {
    setPaused(false);
    // Same trick — click the canvas, drei handles the lock.
    const canvas = document.querySelector("canvas");
    canvas?.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true, view: window })
    );
  };

  return (
    <div className="fixed inset-0 z-[55] flex items-center justify-center bg-[#f5f1e8]/95">
      <div className="text-center px-8">
        <p className="text-[10px] tracking-[0.35em] uppercase text-[#1a1a1a]/50 mb-6">
          Paused
        </p>
        <div className="w-8 h-px bg-[#1a1a1a]/30 mx-auto mb-10" />

        <div className="space-y-4">
          <button
            type="button"
            onClick={resume}
            className="block w-full px-10 py-3.5 bg-[#0f0f0f] text-[#f5f1e8] text-xs tracking-[0.25em] uppercase hover:bg-[#1a1a1a] transition"
          >
            Resume
          </button>
          <button
            type="button"
            onClick={toggleAudio}
            className="block w-full text-[10px] text-[#1a1a1a]/40 hover:text-[#1a1a1a]/70 tracking-[0.25em] uppercase transition"
          >
            Sound · {audioEnabled ? "On" : "Off"}
          </button>
        </div>
      </div>
    </div>
  );
}