import type { ReactNode } from "react";
import { ink } from "@/pulse/ink";

/*
 * Seven signs for the course, on one 28 px grid with one line weight. Each has exactly
 * one white point: the pen, resting where the meaning is.
 */
const POINT = { fill: "#fff", stroke: "none" } as const;

const SIGNS = {
  // Six of twelve hours, live.
  live: (
    <>
      <path d="M14 4a10 10 0 1 1 0 20" />
      <path d="M14 4a10 10 0 0 0 0 20" strokeOpacity="0.35" strokeDasharray="1.5 3.2" />
      <path d="M14 9v5" />
      <circle cx="14" cy="24" r="2.4" {...POINT} />
    </>
  ),
  recording: (
    <>
      <rect x="4" y="6.5" width="20" height="15" rx="2.5" />
      <path d="M8 17.5h12" strokeOpacity="0.35" />
      <path d="M8 17.5h5" />
      <circle cx="13.5" cy="17.5" r="2.4" {...POINT} />
    </>
  ),
  files: (
    <>
      <path d="M8 9V6.5A2.5 2.5 0 0 1 10.5 4H18l5 5v9.500a2.5 2.5 0 0 1-2.5 2.500H20" strokeOpacity="0.35" />
      <path d="M5 11.500A2.5 2.5 0 0 1 7.5 9H16v12.500a2.5 2.5 0 0 1-2.5 2.500h-6A2.5 2.5 0 0 1 5 21.500Z" />
      <path d="M8.5 14h4" />
      <circle cx="9" cy="18.8" r="2.4" {...POINT} />
    </>
  ),
  group: (
    <>
      <path d="M24 13.500c0 4.7-4.5 8.5-10 8.5-1.4 0-2.8-.2-4-.7L4.5 23l1.4-4.400A7.8 7.8 0 0 1 4 13.500C4 8.8 8.5 5 14 5s10 3.8 10 8.500Z" />
      <circle cx="10" cy="14.8" r="1.7" {...POINT} fillOpacity="0.45" />
      <circle cx="14.8" cy="12.5" r="2.4" {...POINT} />
    </>
  ),
  words: (
    <>
      <path d="M9 7 4 14l5 7M19 7l5 7-5 7" strokeOpacity="0.35" />
      <path d="M11 14h4.5" />
      <circle cx="17" cy="14" r="2.4" {...POINT} />
    </>
  ),
  laptop: (
    <>
      <path d="M6.5 6h15A1.5 1.5 0 0 1 23 7.500V18H5V7.500A1.5 1.5 0 0 1 6.5 6Z" />
      <path d="M3 22h22" />
      <circle cx="14" cy="22" r="2.4" {...POINT} />
    </>
  ),
  account: (
    <>
      <circle cx="14" cy="14" r="10" />
      <path d="M8 21c.9-3 3.2-4.6 6-4.600s5.1 1.6 6 4.6" />
      <circle cx="14" cy="11.5" r="2.8" {...POINT} />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type Sign = keyof typeof SIGNS;

export const Icon = ({ sign }: { sign: Sign }) => (
  <svg
    viewBox="0 0 28 28"
    width="28"
    height="28"
    fill="none"
    stroke={ink.teaching}
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="shrink-0"
  >
    {SIGNS[sign]}
  </svg>
);
