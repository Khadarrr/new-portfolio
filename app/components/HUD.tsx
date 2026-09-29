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
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="text-center text-amber-100 max-w-lg p-8">
        <h1 className="text-6xl font-serif mb-3 text-amber-200 drop-shadow-[0_0_20px_rgba(252,211,77,0.35)]">
          WELCOME
        </h1>
        <p className="text-amber-300/70 text-sm tracking-widest uppercase mb-8">
          TO my walkable portfolio
        </p>
        <div className="text-neutral-300 mb-8 leading-relaxed space-y-2">
          <p>
            <kbd className="px-2 py-0.5 bg-neutral-800 rounded text-xs">WASD</kbd>{" "}
            to move ·{" "}
            <kbd className="px-2 py-0.5 bg-neutral-800 rounded text-xs">Mouse</kbd>{" "}
            to look
          </p>
          <p>
            <kbd className="px-2 py-0.5 bg-neutral-800 rounded text-xs">Shift</kbd>{" "}
            to run ·{" "}
            <kbd className="px-2 py-0.5 bg-neutral-800 rounded text-xs">Esc</kbd>{" "}
            to pause
          </p>
        </div>
        <button
          type="button"
          onClick={enter}
          className="px-8 py-3 rounded-full bg-amber-300 text-black font-semibold hover:bg-amber-200 transition shadow-[0_0_25px_rgba(252,211,77,0.4)]"
        >
          {hasEntered ? "Resume" : "Click to Enter"}
        </button>
        <p className="mt-6 text-xs text-neutral-500">
          Walk up to a painting and click it to view the project
        </p>
        <button
          type="button"
          onClick={toggleAudio}
          className="mt-6 text-xs text-amber-300/60 hover:text-amber-200 transition"
        >
          Sound: {audioEnabled ? "ON 🔊" : "OFF 🔇"}
        </button>
      </div>
    </div>
  );
}