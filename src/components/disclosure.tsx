import type { ReactNode } from "react";

/** Native keyboard support, readable before hydration and without scripts. */
export function Disclosure({ label, children, open, className = "" }: {
  label: string;
  children: ReactNode;
  open?: boolean;
  className?: string;
}) {
  return (
    <details open={open} className={`disclosure group/disclosure ${className}`}>
      <summary>
        <h4><b>{label}</b></h4>
        <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5 shrink-0" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M3 10h14" />
          <path d="M10 3v14" className="group-open/disclosure:hidden" />
        </svg>
      </summary>
      {children}
    </details>
  );
}
