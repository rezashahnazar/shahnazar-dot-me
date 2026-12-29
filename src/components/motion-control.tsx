"use client";

import { useSyncExternalStore } from "react";
import type { Locale } from "@/content/types";
import { motionEvent, paused } from "@/pulse/preference";

function subscribe(update: () => void) {
  window.addEventListener(motionEvent, update);
  return () => window.removeEventListener(motionEvent, update);
}

export function MotionControl({ locale }: { locale: Locale }) {
  const still = useSyncExternalStore(subscribe, paused, () => false);
  const label = locale === "fa"
    ? still ? "ادامهٔ حرکت‌ها" : "توقف حرکت‌ها"
    : still ? "Resume animations" : "Pause animations";

  function toggle() {
    document.documentElement.toggleAttribute("data-paused", !still);
    window.dispatchEvent(new Event(motionEvent));
  }

  return (
    <button type="button" className="grid size-11 shrink-0 place-items-center text-ink hover:text-gold motion-reduce:hidden"
      title={label} aria-label={label} onClick={toggle}>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="currentColor">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d={still ? "M10 7.5v9l7-4.5z" : "M8.5 8H11v8H8.5zm4.5 0h2.5v8H13z"} />
      </svg>
    </button>
  );
}
