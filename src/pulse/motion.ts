import { BEAT_MS } from "./clock";

const clamp = (u: number) => Math.min(1, Math.max(0, u));

/**
 * Easing taken from the heart, as in the films: 33 samples of one measured beat.
 * Ejection is the share of the stroke volume that has left the ventricle: it starts at
 * once and settles. Filling is a rush, a pause and the atrial kick, for long moves.
 */
const EJECTION = [0, 0.067, 0.12, 0.177, 0.236, 0.294, 0.352, 0.406, 0.459, 0.511, 0.56, 0.605, 0.651, 0.694, 0.734, 0.772, 0.808, 0.835, 0.863, 0.886, 0.909, 0.925, 0.94, 0.952, 0.963, 0.972, 0.98, 0.984, 0.991, 0.992, 1, 1, 1];
const FILLING = [0, 0.068, 0.241, 0.402, 0.502, 0.551, 0.59, 0.62, 0.645, 0.663, 0.679, 0.691, 0.701, 0.707, 0.713, 0.722, 0.722, 0.73, 0.736, 0.752, 0.802, 0.861, 0.918, 0.966, 0.992, 1, 1, 1, 1, 1, 1, 1, 1];

const along = (samples: number[]) => (u: number) => {
  const at = clamp(u) * (samples.length - 1);
  const i = Math.min(samples.length - 2, Math.floor(at));
  return samples[i] + (samples[i + 1] - samples[i]) * (at - i);
};

export const eject = along(EJECTION);
export const fill = along(FILLING);

/** Whole beats and the share of the current one, for a cycle of `beats` beats at `slow` times the speed. */
export function phase(ms: number, beats: number, slow = 1) {
  const at = (ms / (BEAT_MS * slow)) % beats;
  const beat = Math.floor(at);
  return { beat, share: at - beat, at };
}

/** The same choice for the same number, on the server and in the browser. */
export const pick = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export const round = (value: number) => Math.round(value * 10) / 10;
export const mix = (from: number, to: number, share: number) => from + (to - from) * share;
