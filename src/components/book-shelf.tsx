import type { ReactNode } from "react";

/*
 * Five books standing on a shelf, seen from the side. The cloth, the sizes and the stamped
 * signs are this site's own; the titles are the books'. Pointing at a book in the list
 * draws its spine forward, and the other way round nothing moves without a reason.
 */
const SIGNS: ReactNode[] = [
  // Genetics: two strands.
  <path key="genetics" d="M7 2c0 7 14 7 14 14S7 23 7 30M21 2c0 7-14 7-14 14s14 7 14 14M9.5 6h9M9.5 26h9M10 16h8" />,
  // Biostatistics: the normal curve.
  <path key="statistics" d="M2 26c6 0 7-20 12-20s6 20 12 20M14 6v20" />,
  // The three olympiad books: first stage, second stage, the world.
  <circle key="first" cx="14" cy="16" r="9" />,
  <g key="second">
    <circle cx="14" cy="16" r="11" />
    <circle cx="14" cy="16" r="5.5" />
  </g>,
  <g key="world">
    <circle cx="14" cy="16" r="11" />
    <path d="M3 16h22M14 5c-6 6-6 16 0 22M14 5c6 6 6 16 0 22" />
  </g>,
];
/** Thickness and height in per cent of the shelf. */
const SIZES = [
  [15.5, 92],
  [12, 84],
  [16.5, 100],
  [16.5, 100],
  [14, 94],
];

export function BookShelf({ titles }: { titles: string[] }) {
  return (
    <div className="shelf" dir="rtl" lang="fa" aria-hidden="true">
      {titles.map((title, i) => (
        <span key={title} className="spine" style={{ width: `${SIZES[i][0]}%`, height: `${SIZES[i][1]}%` }}>
          <svg viewBox="0 0 28 32" className="spine-sign">
            {SIGNS[i]}
          </svg>
          <span className="spine-title" style={title.length > 28 ? { fontSize: "clamp(0.6875rem, 1.25vw, 0.9rem)" } : undefined}>
            {title}
          </span>
        </span>
      ))}
    </div>
  );
}
