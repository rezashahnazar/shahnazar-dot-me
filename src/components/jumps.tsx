"use client";

import { useEffect } from "react";

/**
 * Parts of the page that were never on the screen have only an estimated height, so a jump past
 * them would land in the wrong place. Before the first jump the whole page is laid out.
 */
export function Jumps() {
  useEffect(() => {
    const whole = () => document.documentElement.classList.add("whole");

    const checks: ReturnType<typeof setTimeout>[] = [];
    const letGo = () => {
      checks.forEach(clearTimeout);
      checks.length = 0;
    };
    const signs = ["wheel", "touchstart", "keydown"];
    for (const sign of signs) window.addEventListener(sign, letGo, { passive: true });

    const settle = (target: Element) => target.scrollIntoView({ behavior: "instant", block: "start" });

    // Safari does not hold its place when something above changes height during a jump. When the
    // page has come to rest, the landing is confirmed once, unless the visitor has moved on.
    const confirm = (target: Element) => {
      letGo();
      let last = Number.NaN;
      const look = () => {
        const now = window.scrollY;
        if (now === last) return settle(target);
        last = now;
        checks.push(setTimeout(look, 200));
      };
      checks.push(setTimeout(look, 900));
    };

    const before = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]');
      if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      whole();
      const target = link.hash.length > 1 && document.getElementById(link.hash.slice(1));
      if (target) confirm(target);
    };
    document.addEventListener("click", before, true);

    // A link from outside opens the page at a part of it. The browser's own jump may come before
    // or after the page has its true height, so the place is checked until it holds.
    const target = window.location.hash.length > 1 && document.getElementById(window.location.hash.slice(1));
    if (target) {
      whole();
      settle(target);
      for (const wait of [120, 400, 900]) checks.push(setTimeout(() => settle(target), wait));
    }
    window.addEventListener("popstate", whole);
    return () => {
      letGo();
      for (const sign of signs) window.removeEventListener(sign, letGo);
      document.removeEventListener("click", before, true);
      window.removeEventListener("popstate", whole);
    };
  }, []);

  return null;
}
