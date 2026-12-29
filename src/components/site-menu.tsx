"use client";

import { useEffect, useRef } from "react";
import { Strip } from "@/drawings/strip";
import type { NavItem } from "./site-nav";

interface Props {
  label: string;
  closeLabel: string;
  items: NavItem[];
}

/** The phone's navigation: a full screen of large words, closed by tapping one. */
export function SiteMenu({ label, closeLabel, items }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const dismiss = () => {
      if (wide.matches) ref.current?.close();
    };
    wide.addEventListener("change", dismiss);
    return () => wide.removeEventListener("change", dismiss);
  }, []);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={label}
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
        className="-me-3 grid size-11 place-items-center text-ink"
      >
        <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round">
          <path d="M4 8.5h16M4 15.5h16" />
        </svg>
      </button>
      <dialog
        ref={ref}
        aria-label={label}
        data-ground="night"
        className="m-0 open:flex flex-col h-dvh max-h-none w-screen max-w-none overflow-x-clip overflow-y-auto overscroll-contain bg-night p-5 text-ink"
      >
        <form method="dialog" className="flex justify-end">
          <button aria-label={closeLabel} className="-me-3 -mt-2 grid size-11 place-items-center">
            <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </form>
        <ul className="mt-10 space-y-3">
          {items.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={close} className="type-title inline-block font-extrabold">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="pointer-events-none -mx-5 mt-auto pb-[calc(env(safe-area-inset-bottom)+1.75rem)] pt-8" dir="ltr">
          <Strip />
        </div>
      </dialog>
    </div>
  );
}
