"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { site } from "@/content/profile";
import type { HelpItem, Service } from "@/content/types";
import { Filmstrip } from "@/drawings/filmstrip";
import { Layers } from "@/drawings/layers";
import { Reader } from "@/drawings/reader";
import { Turn } from "@/drawings/turn";
import { Vector } from "@/drawings/vector";
import { Voices } from "@/drawings/voices";
import { Workshop } from "@/drawings/workshop";
import { motionEvent, paused } from "@/pulse/preference";
import { Resting } from "@/pulse/use-pulse";
import { Rich } from "./rich";

const DRAWINGS: Record<Service, ReactNode> = {
  "private-sessions": <Turn />,
  "ai-in-medicine": <Reader />,
  "ai-agent-workshops": <Workshop />,
  "ai-products": <Layers />,
  "medical-films": <Filmstrip />,
  "ecg-teaching": <Vector />,
  talks: <Voices />,
};

/** How long a drawing works before the next one does: eight beats. */
const TURN_MS = 6400;

/**
 * Six reasons to write to him, all of them readable at once. One drawing is at work at a time:
 * they take turns on a wide screen, the one under a pointer goes first, and on a phone it is
 * the one in the middle of the screen.
 */
export function Invitations({ items, write }: { items: HelpItem[]; write: string }) {
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<number>();
  const [touring, setTouring] = useState(false);

  useEffect(() => {
    const box = list.current;
    if (!box) return;
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    const cells = [...box.children];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (wide) setTouring(isIntersecting);
          else if (isIntersecting) setActive(cells.indexOf(target));
        }
      },
      wide ? { threshold: 0.4 } : { rootMargin: "-48% 0px -48% 0px" },
    );
    for (const target of wide ? [box] : cells) observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!touring) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let next: ReturnType<typeof setTimeout>;
    const sync = () => {
      clearTimeout(next);
      if (reduce.matches || paused()) return;
      next = setTimeout(() => setActive(((active ?? -1) + 1) % items.length), active === undefined ? 0 : TURN_MS);
    };
    sync();
    window.addEventListener(motionEvent, sync);
    reduce.addEventListener("change", sync);
    return () => {
      clearTimeout(next);
      window.removeEventListener(motionEvent, sync);
      reduce.removeEventListener("change", sync);
    };
  }, [active, items.length, touring]);

  return (
    <ul ref={list} className="mt-8 grid gap-x-14 lg:mt-12 lg:grid-cols-3 lg:gap-y-14">
      {items.map((item, i) => (
        <li
          key={item.id}
          id={item.id}
          onPointerEnter={(event) => {
            if (event.pointerType !== "mouse") return;
            setTouring(false);
            setActive(i);
          }}
          onPointerLeave={(event) => event.pointerType === "mouse" && setTouring(true)}
          className="flex scroll-mt-6 gap-5 border-t border-hair py-6 lg:flex-col lg:gap-0 lg:pb-0"
        >
          <div className="sketch shrink-0" aria-hidden="true">
            <div className="aspect-[4/3]">
              <Resting value={i !== active}>{DRAWINGS[item.id]}</Resting>
            </div>
          </div>
          <div className="min-w-0 lg:mt-4">
            <h4 className="text-xl leading-tight text-ink rtl:leading-normal">
              <Rich>{item.title}</Rich>
            </h4>
            <p className="type-small mt-2">{item.body}</p>
            {item.projectLink && <a href="#syncopeai" className="link me-5 mt-1 inline-flex min-h-11 items-center">{item.projectLink}</a>}
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent(item.subject)}`}
              className="link mt-1 inline-flex min-h-11 items-center"
            >
              {write}
              <span className="sr-only">: {item.subject}</span>
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}
