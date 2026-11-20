"use client";
import { useEffect } from "react";
import { useMuseumStore } from "../stores/useMuseumStore";

export const keys: Record<string, boolean> = {};

export function useKeyboard() {
  useEffect(() => {
    const movementKeys = new Set([
      "KeyW",
      "KeyA",
      "KeyS",
      "KeyD",
      "ArrowUp",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ShiftLeft",
      "ShiftRight",
    ]);
    const down = (event: KeyboardEvent) => {
      if (!movementKeys.has(event.code)) return;
      const { hasEntered, paused, selected } = useMuseumStore.getState();
      if (!hasEntered || paused || selected) return;
      if (event.target instanceof HTMLElement && event.target.isContentEditable) return;
      event.preventDefault();
      keys[event.code] = true;
    };
    const up = (event: KeyboardEvent) => {
      if (movementKeys.has(event.code)) keys[event.code] = false;
    };
    const clear = () => {
      for (const code of movementKeys) keys[code] = false;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", clear);
    document.addEventListener("visibilitychange", clear);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", clear);
      document.removeEventListener("visibilitychange", clear);
      clear();
    };
  }, []);
}