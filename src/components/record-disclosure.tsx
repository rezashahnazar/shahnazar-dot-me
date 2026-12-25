"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ink, type Subject } from "@/pulse/ink";

interface Props {
  id?: string;
  open: boolean;
  subject: Subject;
  heading: ReactNode;
  children: ReactNode;
}

/** Folds on phones and unfolds when a link leads to it. On a wide screen it is always open. */
export function RecordDisclosure({ id, open, subject, heading, children }: Props) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const sync = () => {
      const chosen = id && window.location.hash === `#${id}`;
      if (ref.current && (wide.matches || chosen)) ref.current.open = true;
    };
    sync();
    wide.addEventListener("change", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      wide.removeEventListener("change", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, [id]);

  return (
    <details ref={ref} id={id} open={open} className="record strand group/record" style={{ color: ink[subject] }}>
      <summary className="flex min-h-[4.5rem] cursor-pointer items-center justify-between gap-4 text-ink lg:cursor-default">
        {heading}
        <svg
          viewBox="0 0 20 20"
          aria-hidden="true"
          className="size-5 shrink-0 lg:hidden"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
        >
          <path d="M3 10h14" />
          <path d="M10 3v14" className="group-open/record:hidden" />
        </svg>
      </summary>
      <div className="pb-10 pt-1 text-body">{children}</div>
    </details>
  );
}
