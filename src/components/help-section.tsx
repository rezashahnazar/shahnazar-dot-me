"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { site } from "@/content/profile";
import type { PageContent, Service } from "@/content/types";
import { Filmstrip } from "@/drawings/filmstrip";
import { Layers } from "@/drawings/layers";
import { Reader } from "@/drawings/reader";
import { Turn } from "@/drawings/turn";
import { Vector } from "@/drawings/vector";
import { Voices } from "@/drawings/voices";
import { Workshop } from "@/drawings/workshop";
import { Rich } from "./rich";

/** `trim` takes the empty air around a flat drawing away on phones, where it sits in the text. */
const DRAWINGS: Record<Service, { drawing: ReactNode; light: string; trim?: string }> = {
  "private-sessions": { drawing: <Turn />, light: "#221c3d", trim: "-mb-4 -mt-6" },
  "ai-in-medicine": { drawing: <Reader />, light: "#0e2c2c", trim: "-mb-12 -mt-16" },
  "ai-agent-workshops": { drawing: <Workshop />, light: "#33181a" },
  "ai-products": { drawing: <Layers />, light: "#221c3d" },
  "medical-films": { drawing: <Filmstrip />, light: "#2b2210", trim: "-mb-4 -mt-6" },
  "ecg-teaching": { drawing: <Vector />, light: "#33181a" },
  talks: { drawing: <Voices />, light: "#33181a" },
};

/** How long a service stays when nobody touches the list: eight beats. */
const STAY_MS = 6400;

/**
 * What people can come to him for. One service is open at a time and its drawing plays:
 * beside the list on a wide screen, inside it on a phone. Every service keeps its own address.
 * On a wide screen the list goes through all of them by itself, waits under a pointer, and stops
 * for good once a visitor chooses.
 */
export function HelpSection({ help }: { help: PageContent["help"] }) {
  const [open, setOpen] = useState<Service>(help.items[0].id);

  const [touring, setTouring] = useState(false);
  const list = useRef<HTMLUListElement>(null);
  const chosen = useRef(false);

  const choose = (id: Service) => {
    chosen.current = true;
    setTouring(false);
    setOpen(id);
  };

  useEffect(() => {
    const box = list.current;
    const able = window.matchMedia("(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)");
    if (!box || !able.matches) return;
    const observer = new IntersectionObserver(([entry]) => setTouring(entry.isIntersecting && !chosen.current), {
      threshold: 0.6,
    });
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!touring) return;
    const next = setTimeout(() => {
      const at = help.items.findIndex((item) => item.id === open);
      setOpen(help.items[(at + 1) % help.items.length].id);
    }, STAY_MS);
    return () => clearTimeout(next);
  }, [help.items, open, touring]);

  useEffect(() => {
    const follow = () => {
      const named = help.items.find((item) => `#${item.id}` === window.location.hash);
      if (!named) return;
      chosen.current = true;
      setTouring(false);
      setOpen(named.id);
      // The item above it has just closed, so its place on the page has moved.
      setTimeout(() => document.getElementById(named.id)?.scrollIntoView(), 460);
    };
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, [help.items]);

  return (
    <section id="help" className="page pt-24 lg:pt-36">
      <div className="lg:grid lg:grid-cols-2 lg:gap-x-16">
        <h2 className="type-title">
          <Rich>{help.heading}</Rich>
        </h2>
        <div>
          <p className="type-lead mt-5 max-w-[36rem] lg:mt-1">{help.about}</p>
          <p className="type-small mt-4 text-quiet">{help.boundary}</p>
        </div>
      </div>

      <div className="mt-12 lg:mt-20 lg:grid lg:grid-cols-2 lg:gap-x-16">
        <div className="hidden items-center lg:flex" aria-hidden="true">
          <div className="relative mx-auto aspect-[4/3] w-full max-w-[34rem]">
            {/* Each subject brings its own light. */}
            {help.items.map(({ id }) => (
              <div
                key={id}
                className={`absolute -inset-x-[14%] -inset-y-[32%] transition-opacity duration-500 ${id === open ? "" : "opacity-0"}`}
                style={{ background: `radial-gradient(50% 50% at 50% 50%, ${DRAWINGS[id].light}, transparent)` }}
              />
            ))}
            <div key={open} className="relative size-full">
              {DRAWINGS[open].drawing}
            </div>
          </div>
        </div>
        <ul
          ref={list}
          onPointerEnter={(event) => event.pointerType === "mouse" && setTouring(false)}
          onPointerLeave={(event) => event.pointerType === "mouse" && setTouring(!chosen.current)}
          onFocus={() => {
            chosen.current = true;
            setTouring(false);
          }}
        >
          {help.items.map((item) => (
            <li key={item.id} id={item.id} className="relative border-b border-hair first:border-t">
              <details
                className="service group"
                open={item.id === open}
                onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(item.id)}
              >
                <summary
                  className="flex min-h-[4.5rem] cursor-pointer items-center justify-between gap-4 text-quiet transition-colors hover:text-ink group-open:text-ink"
                  onClick={(event) => {
                    // One is always open, so a second tap on it changes nothing.
                    event.preventDefault();
                    choose(item.id);
                  }}
                >
                  <h3 className="type-heading text-current [&_b]:text-current">
                    <Rich>{item.title}</Rich>
                  </h3>
                  <span className="service-dot" />
                </summary>
                {/* Equal heights on wide screens: the list never moves under the pointer. */}
                <div className="pb-7 lg:min-h-[17rem] xl:min-h-[12.75rem]">
                  <div className="mb-6 mt-2 lg:hidden" aria-hidden="true">
                    <div className={`mx-auto aspect-[4/3] w-full max-w-md ${DRAWINGS[item.id].trim ?? ""}`}>
                      {item.id === open && DRAWINGS[item.id].drawing}
                    </div>
                  </div>
                  <p className="max-w-[36rem]">{item.body}</p>
                  <a
                    href={item.page?.href ?? `mailto:${site.email}?subject=${encodeURIComponent(item.subject)}`}
                    className="link mt-3 inline-flex min-h-11 items-center"
                  >
                    {item.page?.label ?? help.write}
                  </a>
                </div>
              </details>
              {item.id === open && <span className="service-time max-lg:hidden" data-running={touring} />}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
