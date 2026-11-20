"use client";

import { useCallback, useEffect } from "react";
import { useTouchDevice } from "../hooks/useTouchDevice";
import { useMuseumStore } from "../stores/useMuseumStore";

export function PauseMenu() {
  const isTouchDevice = useTouchDevice();
  const paused = useMuseumStore((s) => s.paused);
  const selected = useMuseumStore((s) => s.selected);
  const locked = useMuseumStore((s) => s.locked);
  const setPaused = useMuseumStore((s) => s.setPaused);

  const resume = useCallback(() => {
    setPaused(false);
    if (isTouchDevice) return;

    const canvas = document.querySelector("canvas");
    if (!canvas?.requestPointerLock) return;

    const request = canvas.requestPointerLock();
    request?.catch(() => setPaused(false));
  }, [isTouchDevice, setPaused]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.code === "Escape" && paused && !selected) {
        resume();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [paused, resume, selected]);

  if (!paused || selected || locked) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-heading"
      className="fixed inset-0 z-[55] flex items-center justify-center bg-[#f5f1e8]/95"
    >
      <div className="text-center px-8">
        <h2 id="pause-heading" className="text-[10px] tracking-[0.35em] uppercase text-[#1a1a1a]/50 mb-6">
          Paused
        </h2>
        <div className="w-8 h-px bg-[#1a1a1a]/30 mx-auto mb-10" />

        <button
          type="button"
          onClick={resume}
          className="block w-full px-10 py-3.5 bg-[#0f0f0f] text-[#f5f1e8] text-xs tracking-[0.25em] uppercase hover:bg-[#1a1a1a] transition"
        >
          Resume
        </button>
      </div>
    </div>
  );
}