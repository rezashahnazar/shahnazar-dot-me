"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { textDirection } from "@/lib/direction";
import { activeAt, digits, yearOf } from "@/content/life";
import type { Locale, PageContent } from "@/content/types";
import { BEAT_MS } from "@/pulse/clock";
import { ink } from "@/pulse/ink";
import { round } from "@/pulse/motion";
import { usePulse } from "@/pulse/use-pulse";
import { LEADS, NOW, PLANS, START, TALL, show } from "./career-plan";
import { Recording, percent } from "./career-recording";

const plan = PLANS.tall;

/** The moments worth stopping at: each time the picture of his life changes. */
const STOPS = [2008.6, 2011, 2014.5, 2016.2, 2019.5, 2022.25, 2023.65, 2024.6, 2025.8, NOW];
/** The first reading rests two beats on each of them. */
const REST_MS = 2 * BEAT_MS;

/** Where a value lies between the entries of one list, carried over to another. */
function between(value: number, from: readonly number[], to: readonly number[]) {
  const i = Math.max(1, from.findIndex((entry, k) => k > 0 && (value <= entry || k === from.length - 1)));
  const share = Math.min(1, Math.max(0, (value - from[i - 1]) / (from[i] - from[i - 1] || 1)));
  return to[i - 1] + (to[i] - to[i - 1]) * share;
}
const nearest = (value: number, list: readonly number[]) =>
  list.reduce((best, entry, i) => (Math.abs(entry - value) < Math.abs(list[best] - value) ? i : best), 0);

interface Props {
  life: PageContent["life"];
  locale: Locale;
}

/**
 * Phones: the recording holds still on one screen and the moments pass below it, under the
 * thumb. How far the cards have been pushed is the only truth here. The caliper, the year and
 * the lit lines all follow it, whether a thumb, a button, a key or the first reading pushes.
 */
export function CareerPhone({ life, locale }: Props) {
  const [year, setYear] = useState(yearOf(NOW, locale));
  const [stop, setStop] = useState(STOPS.length - 1);
  const cards = useRef<HTMLUListElement>(null);
  const start = useRef<number | undefined>(undefined);
  const sent = useRef(-1);
  /** The first reading is over, or a visitor has taken it. */
  const done = useRef(false);

  /** How far the list must be pushed for each card to stand at the start of the line. */
  const places = useCallback(() => {
    const items = [...(cards.current?.children ?? [])] as HTMLElement[];
    return items.map((item) => Math.abs(item.offsetLeft - items[0].offsetLeft));
  }, []);
  const go = useCallback(
    (to: number, behavior: ScrollBehavior) => {
      const left = places()[Math.min(STOPS.length - 1, Math.max(0, to))];
      cards.current?.scrollTo({ left: locale === "fa" ? -left : left, behavior });
    },
    [locale, places],
  );

  const draw = useCallback(
    (ms: number, box: HTMLElement) => {
      if (ms < 0) return;
      box
        .querySelector("[data-now] path")
        ?.setAttribute("stroke-width", String(round(20 + 14 * Math.exp(-(ms % BEAT_MS) / 130))));
      if (done.current) return;
      if (start.current === undefined) {
        if (box.getBoundingClientRect().top > window.innerHeight * 0.5) return;
        start.current = ms;
      }
      const to = Math.floor((ms - start.current) / REST_MS);
      if (to === sent.current) return;
      sent.current = to;
      if (to < STOPS.length) go(to, "smooth");
      else done.current = true;
    },
    [go],
  );
  const ref = usePulse<HTMLDivElement>(draw, -1);

  const follow = useCallback(() => {
    const list = cards.current;
    if (!list || !ref.current) return;
    const at = plan.time(between(Math.abs(list.scrollLeft), places(), STOPS.map(plan.x)));
    show(ref.current, plan, at, done.current ? NOW : at);
    setYear(yearOf(at + 0.001, locale));
    setStop(nearest(Math.abs(list.scrollLeft), places()));
  }, [locale, places, ref]);

  // Until the first reading the paper is empty. Without motion it stands finished, at today.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      done.current = true;
      go(STOPS.length - 1, "instant");
    }
    follow();
  }, [follow, go]);

  const take = () => {
    if (done.current) return;
    done.current = true;
    follow();
  };
  const step = (by: number) => {
    take();
    go(stop + by, "smooth");
  };
  const drag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.type === "pointermove" && !event.buttons) return;
    take();
    const list = cards.current!;
    const area = event.currentTarget.getBoundingClientRect();
    const along = ((event.clientX - area.left) / area.width) * TALL.width;
    const left = between(locale === "fa" ? TALL.width - along : along, STOPS.map(plan.x), places());
    // The cards follow the finger freely and settle on one of them when it lifts.
    list.style.scrollSnapType = "none";
    list.scrollLeft = locale === "fa" ? -left : left;
  };
  const drop = () => {
    const list = cards.current!;
    if (!list.style.scrollSnapType) return;
    go(nearest(Math.abs(list.scrollLeft), places()), "smooth");
    setTimeout(() => list.style.removeProperty("scroll-snap-type"), 500);
  };
  const key = (event: KeyboardEvent) => {
    const [forward, back] = locale === "fa" ? ["ArrowLeft", "ArrowRight"] : ["ArrowRight", "ArrowLeft"];
    const by = { [forward]: 1, ArrowUp: 1, [back]: -1, ArrowDown: -1, Home: -99, End: 99 }[event.key];
    if (!by) return;
    event.preventDefault();
    step(by);
  };

  const rows = (at: number) => LEADS.map((lead) => ({ lead, rows: activeAt(at, locale, lead) })).filter((one) => one.rows.length);
  const said = [
    digits(year, locale),
    ...rows(STOPS[stop]).flatMap((one) => one.rows.map((row) => [row.title, ...row.at].join(life.and))),
  ].join(". ");

  return (
    <div ref={ref} className="career-phone">
      <div
        role="slider"
        tabIndex={0}
        aria-label={life.slider}
        aria-valuemin={yearOf(START, locale)}
        aria-valuemax={yearOf(NOW, locale)}
        aria-valuenow={year}
        aria-valuetext={said}
        onPointerDown={drag}
        onPointerMove={drag}
        onPointerUp={drop}
        onPointerCancel={drop}
        onKeyDown={key}
        className="career relative mt-5"
      >
        <Recording name="phone" size={TALL} plan={plan} locale={locale} bold={false}>
          {LEADS.map((lead) => (
            <span
              key={lead}
              aria-hidden="true"
              className="career-mark career-lead"
              style={{ color: ink[lead], insetInlineStart: 0, top: percent(TALL.base[lead] + 5, TALL.height) }}
            >
              {life.leads[lead]}
            </span>
          ))}
        </Recording>
      </div>
      <div className="mt-8 flex items-center justify-between">
        <p className="career-year" aria-hidden="true">
          {digits(year, locale)}
        </p>
        <div className="-me-2 flex">
          <Step label={life.earlier} off={stop === 0} onClick={() => step(-1)} d="M14.5 5.5 8 12l6.5 6.5" />
          <Step label={life.later} off={stop === STOPS.length - 1} onClick={() => step(1)} d="M9.5 5.5 16 12l-6.5 6.5" />
        </div>
      </div>
      <ul ref={cards} tabIndex={0} className="career-cards" onScroll={follow} onPointerDown={take} onTouchStart={take} onWheel={take}>
        {STOPS.map((at, i) => (
          <li key={at} data-on={i === stop}>
            <span className="sr-only">{digits(yearOf(at, locale), locale)}</span>
            {rows(at).map((one) => (
              <div key={one.lead} style={{ borderColor: ink[one.lead] }}>
                <span className="sr-only">{life.leads[one.lead]}: </span>
                {one.rows.map((row) => (
                  <p key={row.title}>
                    <b {...textDirection(row.title)}>{row.title}</b>{" "}
                    <span {...textDirection(row.at.join(life.and))} className="text-quiet">{row.at.join(life.and)}</span>
                  </p>
                ))}
              </div>
            ))}
          </li>
        ))}
      </ul>
    </div>
  );
}

const Step = ({ label, off, onClick, d }: { label: string; off: boolean; onClick: () => void; d: string }) => (
  <button
    type="button"
    aria-label={label}
    aria-disabled={off}
    onClick={onClick}
    className="grid size-12 place-items-center text-ink transition-opacity aria-disabled:opacity-25"
  >
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-6 rtl:-scale-x-100"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  </button>
);
