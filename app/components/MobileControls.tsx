"use client";

import { useEffect, useRef, useState } from "react";
import { keys } from "../hooks/useKeyboard";

export function MobileControls() {
  const [isMobile, setIsMobile] = useState(false);
  const [stick, setStick] = useState({ x: 0, y: 0 });
  const stickRef = useRef<HTMLDivElement>(null);
  const stickActive = useRef(false);

  useEffect(() => {
    setIsMobile(matchMedia("(hover: none)").matches);
  }, []);

  useEffect(() => {
    if (!isMobile) return;

    const onMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;

      if (
        t.clientX < window.innerWidth / 2 &&
        stickActive.current &&
        stickRef.current
      ) {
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

    const onEnd = () => {
      stickActive.current = false;
      setStick({ x: 0, y: 0 });
      keys["KeyW"] = keys["KeyS"] = keys["KeyA"] = keys["KeyD"] = false;
    };

    window.addEventListener("touchmove", onMove);
    window.addEventListener("touchend", onEnd);
    return () => {
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onEnd);
    };
  }, [isMobile]);

  if (!isMobile) return null;

  return (
    <div
      ref={stickRef}
      onTouchStart={() => (stickActive.current = true)}
      className="fixed bottom-10 left-10 z-40 w-32 h-32 rounded-full bg-white/5 border border-white/20 backdrop-blur-md touch-none select-none"
    >
      <div
        className="absolute top-1/2 left-1/2 w-14 h-14 rounded-full bg-amber-300/70 border border-amber-200 pointer-events-none"
        style={{
          transform: `translate(calc(-50% + ${stick.x}px), calc(-50% + ${stick.y}px))`,
        }}
      />
    </div>
  );
}