"use client";

import { createContext, useContext, useEffect, useRef } from "react";
import { beatWith } from "./clock";

/** True where a drawing should stand finished until its turn comes. */
export const Resting = createContext(false);

/** Ties an element to the shared heartbeat. `draw` must be a stable function. */
export function usePulse<T extends Element>(draw: (ms: number, element: T) => void, rest = 0) {
  const ref = useRef<T>(null);
  const resting = useContext(Resting);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (resting) return draw(rest, element);
    return beatWith(element, (ms) => draw(ms, element), rest);
  }, [draw, rest, resting]);

  return ref;
}
