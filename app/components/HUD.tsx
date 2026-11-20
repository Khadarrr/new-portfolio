"use client";

import { useEffect } from "react";
import { useTouchDevice } from "../hooks/useTouchDevice";
import { useMuseumStore } from "../stores/useMuseumStore";

export function HUD() {
  const isTouchDevice = useTouchDevice();
  const locked = useMuseumStore((s) => s.locked);
  const paused = useMuseumStore((s) => s.paused);
  const selected = useMuseumStore((s) => s.selected);
  const hasEntered = useMuseumStore((s) => s.hasEntered);
  const setLocked = useMuseumStore((s) => s.setLocked);
  const setPaused = useMuseumStore((s) => s.setPaused);
  const setHasEntered = useMuseumStore((s) => s.setHasEntered);

  // Just listen. Don't request. drei's PointerLockControls does the requesting.
  useEffect(() => {
    const onLockChange = () => {
      const isLocked = document.pointerLockElement !== null;
      const state = useMuseumStore.getState();
      setLocked(isLocked);
      if (isLocked) {
        setPaused(false);
      } else if (state.locked && !state.selected) {
        setPaused(true);
      }
    };

    document.addEventListener("pointerlockchange", onLockChange);
    return () => {
      document.removeEventListener("pointerlockchange", onLockChange);
    };
  }, [setLocked, setPaused]);

  const enter = () => {
    setHasEntered(true);
    setPaused(false);
    if (isTouchDevice) return;

    const canvas = document.querySelector("canvas");
    if (!canvas?.requestPointerLock) return;

    const request = canvas.requestPointerLock();
    request?.catch(() => setPaused(false));
  };

  if (locked || paused || selected) return null;

  if (hasEntered) {
    return (
      <div className="fixed top-4 left-4 right-4 z-40 flex items-center justify-between pointer-events-none">
        <p className="mono-label text-[#f5f1e8]/65 drop-shadow">
          The Gallery <span className="mx-2 text-[#c0a66a]">/</span> Tap an artwork to explore
        </p>
        <div className="pointer-events-auto">
          <button
            type="button"
            onClick={() => setPaused(true)}
            className="border border-[#f5f1e8]/20 bg-[#171713]/60 px-3 py-2 text-[9px] tracking-[0.18em] uppercase text-[#f5f1e8]/75 backdrop-blur transition hover:bg-[#171713]/85"
          >
            Pause
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-40 flex items-end md:items-center justify-center bg-[#f5f1e8]/96 px-5 pb-8 md:p-8">
      <div className="absolute left-6 top-6 right-6 flex items-center justify-between text-[9px] uppercase tracking-[0.24em] text-[#171713]/45">
        <span>Khadar Hashi</span>
        <span>Portfolio / 2026</span>
      </div>
      <div className="w-full max-w-xl text-center md:text-left enter-rise">
        <p className="mono-label text-[#171713]/45 mb-5 md:mb-7">
          Interactive exhibition
        </p>
        <h1 className="text-[clamp(3.2rem,10vw,6.8rem)] leading-[0.82] font-serif font-light text-[#171713] tracking-[-0.055em] mb-7 md:mb-9">
          The<br />Gallery
        </h1>
        <div className="h-px w-full bg-[#171713]/15 mb-6 md:mb-8" />
        <div className="grid md:grid-cols-[1fr_auto] gap-7 md:gap-12 items-end">
          <p className="text-sm leading-7 text-[#171713]/65 max-w-sm mx-auto md:mx-0 font-light">
            Move through a collection of selected work in web development,
            artificial intelligence, and 3D experiences.
          </p>
          <button
            type="button"
            onClick={enter}
            aria-label={hasEntered ? "Resume the gallery" : "Enter the gallery"}
            className="group w-full md:w-auto px-8 py-4 bg-[#171713] text-[#f5f1e8] text-[10px] tracking-[0.28em] uppercase transition hover:bg-[#3a372f]"
          >
            {hasEntered ? "Resume" : "Enter gallery"}
            <span className="inline-block ml-4 transition-transform group-hover:translate-x-1">→</span>
          </button>
        </div>
        <div className="mt-7 md:mt-10 flex flex-wrap justify-center md:justify-start items-center gap-x-5 gap-y-3 text-[9px] uppercase tracking-[0.18em] text-[#171713]/42">
          <span><kbd className="mr-2 border border-[#171713]/20 px-1.5 py-1">WASD</kbd>Move</span>
          <span><kbd className="mr-2 border border-[#171713]/20 px-1.5 py-1">Mouse</kbd>Look</span>
          <span><kbd className="mr-2 border border-[#171713]/20 px-1.5 py-1">Esc</kbd>Pause</span>
          <span className="hidden [@media(hover:none)]:inline">Drag to look · Tap artwork</span>
        </div>
      </div>
    </div>
  );
}
