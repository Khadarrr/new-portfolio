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
    <div className="fixed inset-0 z-55 flex items-center justify-center bg-black/70 backdrop-blur-md">
      <div className="text-center p-10 rounded-2xl border border-amber-300/30 bg-neutral-950/90 max-w-sm">
        <h2 className="text-3xl font-serif text-amber-200 mb-8">Paused</h2>
        <div className="space-y-3">
          <button
            type="button"
            onClick={resume}
            className="w-full px-6 py-3 rounded-full bg-amber-300 text-black font-semibold hover:bg-amber-200 transition"
          >
            Resume
          </button>
          <button
            type="button"
            onClick={toggleAudio}
            className="w-full px-6 py-3 rounded-full border border-amber-300/30 text-amber-200 hover:bg-amber-300/10 transition"
          >
            Sound: {audioEnabled ? "ON" : "OFF"}
          </button>
        </div>
      </div>
    </div>
  );
}