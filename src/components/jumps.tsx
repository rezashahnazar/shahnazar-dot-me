"use client";

import { useEffect } from "react";

/**
 * Parts of the page that were never on the screen have only an estimated height, so a jump past
 * them would land in the wrong place. Before the first jump the whole page is laid out.
 */
export function Jumps() {
  useEffect(() => {
    const whole = () => document.documentElement.classList.add("whole");

    const before = (event: MouseEvent) => {
      if ((event.target as Element).closest?.('a[href^="#"]')) whole();
    };
    document.addEventListener("click", before, true);

    // A link from outside opens the page at a part of it. The browser's own jump may come before
    // or after the page has its true height, so the place is checked until it holds.
    const target = window.location.hash.length > 1 && document.getElementById(window.location.hash.slice(1));
    const checks: ReturnType<typeof setTimeout>[] = [];
    const letGo = () => checks.forEach(clearTimeout);
    if (target) {
      whole();
      const settle = () => target.scrollIntoView({ behavior: "instant", block: "start" });
      settle();
      for (const wait of [120, 400, 900]) checks.push(setTimeout(settle, wait));
      for (const sign of ["wheel", "touchstart", "keydown"]) window.addEventListener(sign, letGo, { once: true, passive: true });
    }
    window.addEventListener("popstate", whole);
    return () => {
      letGo();
      document.removeEventListener("click", before, true);
      window.removeEventListener("popstate", whole);
    };
  }, []);

  return null;
}
