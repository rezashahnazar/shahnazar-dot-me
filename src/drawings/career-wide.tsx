"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { textDirection } from "@/lib/direction";
import { activeAt, digits, roles, yearOf } from "@/content/life";
import type { Locale, PageContent } from "@/content/types";
import { BEAT_MS } from "@/pulse/clock";
import { ink } from "@/pulse/ink";
import { round } from "@/pulse/motion";
import { usePulse } from "@/pulse/use-pulse";
import { LEADS, NOW, PLANS, START, WIDE, show, topLane } from "./career-plan";
import { Recording, percent } from "./career-recording";

const plan = PLANS.wide;
/** The first reading is written in ten beats. */
const SWEEP_MS = 10 * BEAT_MS;

interface ChartProps {
  life: PageContent["life"];
  locale: Locale;
  /** Called with the moment under the caliper. */
  onRead: (at: number) => void;
  reading: { year: number; text: string };
}

function Chart({ life, locale, onRead, reading }: ChartProps) {
  const start = useRef<number | undefined>(undefined);
  /** The first reading is over, or a visitor has taken the caliper. */
  const done = useRef(false);
  const place = useRef(NOW);

  const draw = useCallback(
    (ms: number, box: HTMLElement) => {
      if (ms < 0) return;
      // The present moment beats.
      box
        .querySelector("[data-now] path")
        ?.setAttribute("stroke-width", String(round(20 + 14 * Math.exp(-(ms % BEAT_MS) / 130))));
      if (done.current) return;
      if (start.current === undefined) {
        if (box.getBoundingClientRect().top > window.innerHeight * 0.6) return;
        start.current = ms;
      }
      const share = Math.min(1, (ms - start.current) / SWEEP_MS);
      const at = share === 1 ? NOW : plan.time(plan.x(NOW) * share);
      place.current = at;
      show(box, plan, at, at);
      onRead(at);
      done.current = share === 1;
    },
    [onRead],
  );
  const ref = usePulse<HTMLDivElement>(draw, -1);

  // Before the first reading there is nothing on the paper yet.
  useEffect(() => {
    const box = ref.current;
    if (!box || done.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (box.getBoundingClientRect().top > window.innerHeight * 0.6) show(box, plan, START, START);
  }, [ref]);

  const take = (at: number) => {
    done.current = true;
    place.current = Math.min(NOW, Math.max(START, at));
    if (ref.current) show(ref.current, plan, place.current, NOW);
    onRead(place.current);
  };
  const point = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" && event.type === "pointermove" && !event.buttons) return;
    const area = event.currentTarget.getBoundingClientRect();
    const along = (event.clientX - area.left) / area.width;
    take(plan.time((locale === "fa" ? 1 - along : along) * WIDE.width));
  };
  const step = (event: KeyboardEvent) => {
    const [forward, back] = locale === "fa" ? ["ArrowLeft", "ArrowRight"] : ["ArrowRight", "ArrowLeft"];
    const by = { [forward]: 0.5, ArrowUp: 0.5, [back]: -0.5, ArrowDown: -0.5, PageUp: 3, PageDown: -3 }[event.key];
    const to = event.key === "Home" ? START + 0.5 : event.key === "End" ? NOW : by && place.current + by;
    if (to === undefined) return;
    event.preventDefault();
    take(to);
  };

  const [first, last] = [yearOf(START, locale), yearOf(NOW, locale)];

  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label={life.slider}
      aria-valuemin={first}
      aria-valuemax={last}
      aria-valuenow={reading.year}
      aria-valuetext={reading.text}
      onPointerDown={point}
      onPointerMove={point}
      onKeyDown={step}
      className="career relative"
    >
      <Recording name="wide" size={WIDE} plan={plan} locale={locale} bold>
        {roles.map(
          (role) =>
            role.mark && (
              <span
                key={role.mark.en}
                aria-hidden="true"
                data-mark={role.from}
                className="career-mark text-ink"
                style={{
                  insetInlineStart: percent(plan.x(role.from), WIDE.width),
                  top: percent(WIDE.base[role.subject] - WIDE.lift - topLane(role) * WIDE.step - 29, WIDE.height),
                }}
              >
                <bdi {...textDirection(role.mark[locale])}>{role.mark[locale]}</bdi>
              </span>
            ),
        )}
      </Recording>
    </div>
  );
}

interface Props {
  life: PageContent["life"];
  locale: Locale;
}

/** Wide screens: the recording under a mouse, with every lead read out in its own column. */
export function CareerWide({ life, locale }: Props) {
  const [time, setTime] = useState(NOW);
  // The reading follows by the month: often enough to be exact, seldom enough to be cheap.
  const read = useCallback((at: number) => setTime(Math.floor(at * 12) / 12), []);

  const leads = LEADS.map((lead) => ({ lead, rows: activeAt(time, locale, lead) }));
  const year = yearOf(time, locale);
  const text = [
    digits(year, locale),
    ...leads.flatMap(({ rows }) => rows.map((row) => [row.title, ...row.at].join(life.and))),
  ].join(". ");

  return (
    <>
      <p className="career-year absolute end-0 top-0" aria-hidden="true">
        {digits(year, locale)}
      </p>
      <div className="mt-8">
        <Chart life={life} locale={locale} onRead={read} reading={{ year, text }} />
      </div>
      <dl className="career-reading mt-12">
        {leads.map(({ lead, rows }) => (
          <div key={lead}>
            <dt className="flex items-center gap-2.5" style={{ color: rows.length ? ink[lead] : undefined }}>
              <span className="h-0.5 w-5 shrink-0 rounded-full bg-current" />
              <span className={rows.length ? "font-extrabold" : "text-quiet"}>{life.leads[lead]}</span>
            </dt>
            <dd className="mt-3 min-w-0 space-y-2.5">
              {rows.map((row) => (
                <p key={row.title}>
                  <span {...textDirection(row.title)} className="block text-start text-ink">{row.title}</span>
                  {row.at.length > 0 && <span {...textDirection(row.at.join(life.and))} className="type-small block text-start">{row.at.join(life.and)}</span>}
                </p>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}
