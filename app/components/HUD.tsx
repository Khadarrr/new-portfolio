"use client";

import { useEffect } from "react";
import { useMuseumStore } from "../stores/useMuseumStore";

export function HUD() {
  const locked = useMuseumStore((s) => s.locked);
  const paused = useMuseumStore((s) => s.paused);
  const selected = useMuseumStore((s) => s.selected);
  const hasEntered = useMuseumStore((s) => s.hasEntered);
  const setLocked = useMuseumStore((s) => s.setLocked);
  const setPaused = useMuseumStore((s) => s.setPaused);
  const setHasEntered = useMuseumStore((s) => s.setHasEntered);
  const audioEnabled = useMuseumStore((s) => s.audioEnabled);
  const toggleAudio = useMuseumStore((s) => s.toggleAudio);

  // Just listen. Don't request. drei's PointerLockControls does the requesting.
  useEffect(() => {
    const onLockChange = () => {
      const isLocked = document.pointerLockElement !== null;
      setLocked(isLocked);
      if (isLocked) {
        setPaused(false);
      }
      // Do NOT setPaused(true) here. Unlock without selection just shows
      // the HUD again via the "locked" state going false.
    };

    document.addEventListener("pointerlockchange", onLockChange);
    return () => {
      document.removeEventListener("pointerlockchange", onLockChange);
    };
  }, [setLocked, setPaused]);

  const enter = () => {
    setHasEntered(true);
    // Click the canvas — drei's PointerLockControls listens for the
    // canvas click and requests pointer lock itself. ONE request only.
    const canvas = document.querySelector("canvas");
    canvas?.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true, view: window })
    );
  };

  if (locked || paused || selected) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#f5f1e8]/95">
      <div className="text-center max-w-md px-8">
        <p className="text-[10px] tracking-[0.35em] uppercase text-[#1a1a1a]/50 mb-8">
          Khadar Hashi · Portfolio · 2026
        </p>

        <h1 className="text-5xl font-serif font-light mb-6 text-[#0f0f0f] tracking-tight">
          The Gallery
        </h1>

        <div className="w-8 h-px bg-[#1a1a1a]/30 mx-auto mb-8" />

        <p className="text-[#1a1a1a]/70 text-sm leading-relaxed mb-10 max-w-xs mx-auto font-light">
          A walkable collection of work. Move through the space, approach any
          piece, and click to open the project.
        </p>

        <div className="flex items-center justify-center gap-5 text-[10px] text-[#1a1a1a]/50 uppercase tracking-[0.2em] mb-10">
          <span>
            <kbd className="px-1.5 py-0.5 border border-[#1a1a1a]/20 rounded-sm">WASD</kbd>{" "}
            Move
          </span>
          <span>
            <kbd className="px-1.5 py-0.5 border border-[#1a1a1a]/20 rounded-sm">Mouse</kbd>{" "}
            Look
          </span>
          <span>
            <kbd className="px-1.5 py-0.5 border border-[#1a1a1a]/20 rounded-sm">Esc</kbd>{" "}
            Pause
          </span>
        </div>

        <button
          type="button"
          onClick={enter}
          className="px-10 py-3.5 bg-[#0f0f0f] text-[#f5f1e8] text-xs tracking-[0.25em] uppercase hover:bg-[#1a1a1a] transition"
        >
          {hasEntered ? "Resume" : "Enter"}
        </button>

        <button
          type="button"
          onClick={toggleAudio}
          className="block mx-auto mt-8 text-[10px] text-[#1a1a1a]/40 hover:text-[#1a1a1a]/70 tracking-[0.25em] uppercase transition"
        >
          Sound · {audioEnabled ? "On" : "Off"}
        </button>
      </div>
    </div>
  );
}