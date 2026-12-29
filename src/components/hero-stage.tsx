"use client";

import { motionEvent, paused } from "@/pulse/preference";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Gives the frame depth: the set, the ring and the figure answer the pointer by different
 * amounts, with the weight of a camera on a dolly. Nothing moves on touch screens or for
 * visitors who ask for less motion.
 */
export function HeroStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = ref.current;
    if (!stage) return;
    const motion = window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)");

    let [x, y, toX, toY, frame] = [0, 0, 0, 0, 0];
    const glide = () => {
      x += (toX - x) * 0.045;
      y += (toY - y) * 0.045;
      stage.style.setProperty("--look-x", x.toFixed(4));
      stage.style.setProperty("--look-y", y.toFixed(4));
      frame = Math.abs(toX - x) + Math.abs(toY - y) > 0.001 ? requestAnimationFrame(glide) : 0;
    };
    const look = (event: PointerEvent) => {
      toX = event.clientX / window.innerWidth - 0.5;
      toY = event.clientY / window.innerHeight - 0.5;
      frame ||= requestAnimationFrame(glide);
    };
    const reset = () => {
      window.removeEventListener("pointermove", look);
      cancelAnimationFrame(frame);
      x = y = toX = toY = frame = 0;
      stage.style.removeProperty("--look-x");
      stage.style.removeProperty("--look-y");
    };
    const sync = () => {
      if (motion.matches && !paused()) window.addEventListener("pointermove", look, { passive: true });
      else reset();
    };
    sync();
    window.addEventListener(motionEvent, sync);
    motion.addEventListener("change", sync);
    return () => {
      window.removeEventListener(motionEvent, sync);
      motion.removeEventListener("change", sync);
      reset();
    };
  }, []);

  return (
    <div ref={ref} className="hero-stage pointer-events-none absolute inset-0">
      {children}
    </div>
  );
}
