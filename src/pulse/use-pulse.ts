"use client";

import { useEffect, useRef } from "react";
import { beatWith } from "./clock";

/** Ties an element to the shared heartbeat. `draw` must be a stable function. */
export function usePulse<T extends Element>(draw: (ms: number, element: T) => void, rest = 0) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (element) return beatWith(element, (ms) => draw(ms, element), rest);
  }, [draw, rest]);

  return ref;
}
