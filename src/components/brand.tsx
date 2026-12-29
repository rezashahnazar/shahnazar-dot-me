import type { ReactNode } from "react";

export function SkipLink({ label }: { label: string }) {
  return (
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-30 focus:bg-night focus:p-3 focus:text-gold">
      {label}
    </a>
  );
}

/**
 * The stamp's mark. Two dots, the second higher, is an open call. The third dot
 * lands level when the call is answered, so it appears only at the end of the page.
 */
export function Dots({ state, className = "" }: { state: "open" | "answered"; className?: string }) {
  return (
    <svg
      viewBox={state === "open" ? "0 0 36 24" : "0 0 60 24"}
      aria-hidden="true"
      className={`${state === "open" ? "dots-open" : ""} ${className}`}
      fill="currentColor"
    >
      <circle cx="7" cy="17" r="5.5" />
      <circle cx="28" cy="8" r="7" />
      {state === "answered" && <circle cx="52" cy="17" r="5.5" />}
    </svg>
  );
}

/** A bold name and a quiet value, as the covers write "Bed 12 76/43". */
export function Pair({ name, value, className }: { name: ReactNode; value?: ReactNode; className?: string }) {
  return (
    <span className={className}>
      <b>{name}</b>
      {value && (
        <>
          {" "}
          <bdi className="whitespace-nowrap text-quiet">{value}</bdi>
        </>
      )}
    </span>
  );
}
