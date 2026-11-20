"use client";

import { useEffect, useRef, useState } from "react";
import type { TouchEvent as ReactTouchEvent } from "react";
import { keys } from "../hooks/useKeyboard";
import { useTouchDevice } from "../hooks/useTouchDevice";

export function MobileControls() {
  const isMobile = useTouchDevice();
  const [stick, setStick] = useState({ x: 0, y: 0 });
  const stickRef = useRef<HTMLDivElement>(null);
  const stickActive = useRef(false);
  const activeTouchId = useRef<number | null>(null);

  useEffect(() => {
    if (!isMobile) return;

    const onMove = (e: TouchEvent) => {
      const t = Array.from(e.touches).find(
        (touch) => touch.identifier === activeTouchId.current
      );
      if (!t) return;

      if (stickActive.current && stickRef.current) {
        const rect = stickRef.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        let dx = t.clientX - cx;
        let dy = t.clientY - cy;
        const max = rect.width / 2 - 12;
        const len = Math.hypot(dx, dy);
        if (len > max) {
          dx = (dx / len) * max;
          dy = (dy / len) * max;
        }
        setStick({ x: dx, y: dy });
        const norm = { x: dx / max, y: dy / max };
        keys["KeyW"] = norm.y < -0.3;
        keys["KeyS"] = norm.y > 0.3;
        keys["KeyA"] = norm.x < -0.3;
        keys["KeyD"] = norm.x > 0.3;
      }
    };

    const onEnd = (e: TouchEvent) => {
      if (
        activeTouchId.current !== null &&
        !Array.from(e.changedTouches).some(
          (touch) => touch.identifier === activeTouchId.current
        )
      ) {
        return;
      }
      stickActive.current = false;
      activeTouchId.current = null;
      setStick({ x: 0, y: 0 });
      keys["KeyW"] = keys["KeyS"] = keys["KeyA"] = keys["KeyD"] = false;
    };

    window.addEventListener("touchmove", onMove);
    window.addEventListener("touchend", onEnd);
    window.addEventListener("touchcancel", onEnd);
    return () => {
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onEnd);
      window.removeEventListener("touchcancel", onEnd);
      keys["KeyW"] = keys["KeyS"] = keys["KeyA"] = keys["KeyD"] = false;
    };
  }, [isMobile]);

  if (!isMobile) return null;

  return (
    <div
      ref={stickRef}
      onTouchStart={(event: ReactTouchEvent<HTMLDivElement>) => {
        stickActive.current = true;
        activeTouchId.current = event.changedTouches[0]?.identifier ?? null;
      }}
      className="fixed bottom-10 left-10 z-40 w-32 h-32 rounded-full bg-white/5 border border-white/20 backdrop-blur-md touch-none select-none"
    >
      <div
        className="absolute top-1/2 left-1/2 w-14 h-14 rounded-full bg-amber-300/70 border border-amber-200 pointer-events-none"
        style={{
          transform: `translate(calc(-50% + ${stick.x}px), calc(-50% + ${stick.y}px))`,
        }}
      />
      <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] uppercase tracking-[0.2em] text-white/55">
        Move
      </span>
    </div>
  );
}