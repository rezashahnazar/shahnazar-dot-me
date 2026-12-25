"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { activeAt, digits, moments, roles, timeOf, yearOf, type Role } from "@/content/life";
import type { Locale, PageContent } from "@/content/types";
import { BEAT_MS } from "@/pulse/clock";
import { Dot, Quiet, ink, still } from "@/pulse/ink";
import { round } from "@/pulse/motion";
import { usePulse } from "@/pulse/use-pulse";

/*
 * His career as a recording. Four leads on one true time scale: every role lifts its line off
 * the baseline on the day it began and lets it down on the day it ended, so roles held at the
 * same time run side by side. Whatever is still going on runs into one point, today.
 * A visitor reads it the way he reads an ECG: put the caliper on a moment and look at every lead.
 */
type Lead = Role["subject"];
const LEADS: Lead[] = ["medicine", "teaching", "software", "music"];
const START = 2008.1;
const NOW = 2026.98;
/** The last two years run at a higher paper speed, as an ECG is recorded to see detail. */
const FAST = 2025;
const SPEED = 2.6;
/** From here on, what still goes on runs together. */
const MEET = 2025.75;
/** The first reading is written in ten beats. */
const SWEEP_MS = 10 * BEAT_MS;

interface Size {
  width: number;
  height: number;
  base: Record<Lead, number>;
  middle: number;
  /** How far the first role lifts its line, and each further one beside it. */
  lift: number;
  step: number;
  ease: number;
  axis: number;
}
const WIDE: Size = {
  width: 1184,
  height: 420,
  base: { medicine: 78, teaching: 218, software: 302, music: 366 },
  middle: 222,
  lift: 30,
  step: 10,
  ease: 26,
  axis: 402,
};
const TALL: Size = {
  width: 350,
  height: 264,
  base: { medicine: 40, teaching: 122, software: 176, music: 216 },
  middle: 126,
  lift: 20,
  step: 7,
  ease: 9,
  axis: 246,
};

const smooth = (from: number, to: number, u: number) => {
  const t = Math.min(1, Math.max(0, (u - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/** Roles that overlap in time get lanes of their own, the longest-lasting nearest the baseline. */
function lanesOf(lead: Lead) {
  const lanes: Role[][] = [];
  const lane = new Map<Role, number>();
  const long = (role: Role) => (role.to ?? NOW) - role.from;
  for (const role of roles.filter((one) => one.subject === lead).sort((a, b) => long(b) - long(a))) {
    const free = lanes.findIndex((taken) =>
      taken.every((other) => role.from >= (other.to ?? NOW) || (role.to ?? NOW) <= other.from),
    );
    const at = free < 0 ? lanes.length : free;
    (lanes[at] ??= []).push(role);
    lane.set(role, at);
  }
  return lane;
}
const LANES = new Map(LEADS.flatMap((lead) => [...lanesOf(lead)]));

/** Whether the role began where another at the same place ended, or ended where one began. */
const follows = (role: Role, next = false) =>
  roles.some(
    (other) =>
      other.at !== undefined &&
      other.at.en === role.at?.en &&
      (next ? other.from === role.to : other.to === role.from),
  );

function layout(size: Size) {
  const { width, base, middle, lift, step, ease } = size;
  const paper = (time: number) => Math.min(time, FAST) - START + Math.max(0, time - FAST) * SPEED;
  const scale = (width - 8) / paper(NOW);
  const x = (time: number) => paper(time) * scale;
  const time = (at: number) => {
    const along = at / scale;
    const slow = FAST - START;
    return along < slow ? START + along : FAST + (along - slow) / SPEED;
  };
  const meet = (y: number, at: number) => y + (middle - y) * smooth(x(MEET), x(NOW) - 6, at);

  const height = (role: Role, at: number) => {
    const [from, to] = [x(role.from), role.to ? x(role.to) : Infinity];
    const edge = Math.min(ease, (to - from) / 2);
    // A new role at the same company is a notch, not a new start.
    const rise = follows(role) ? 0.65 + 0.35 * smooth(from, from + edge, at) : smooth(from, from + edge, at);
    const fall = role.to ? (follows(role, true) ? 0.35 : 1) * smooth(to - edge, to, at) : 0;
    const up = rise * (1 - fall);
    return meet(base[role.subject] - up * (lift + LANES.get(role)! * step), at);
  };
  const sample = (from: number, to: number, y: (at: number) => number) => {
    const steps = Math.max(2, Math.ceil((to - from) / 3));
    return still(
      Array.from({ length: steps + 1 }, (_, i) => {
        const at = from + ((to - from) * i) / steps;
        return [at, y(at)] as const;
      }),
    );
  };

  return {
    x,
    time,
    height,
    arcs: roles.map((role) => ({
      role,
      d: sample(x(role.from), x(role.to ?? NOW), (at) => height(role, at)),
    })),
    baselines: LEADS.map((lead) => ({ lead, d: sample(0, x(NOW), (at) => meet(base[lead], at)) })),
    dots: moments.map((moment) => ({ moment, x: x(moment.on), y: meet(base[moment.subject], x(moment.on)) })),
  };
}

type Plan = ReturnType<typeof layout>;
const PLANS = { wide: layout(WIDE), tall: layout(TALL) };

const isOn = (role: Role, at: number) => role.from <= at && at < (role.to ?? Infinity);

/** Puts the caliper on a moment, with everything drawn up to `written`. */
function show(box: Element, plan: Plan, at: number, written: number) {
  const across = plan.x(at);
  const rest = at >= NOW ? "0.8" : "0.45";
  box.querySelector("[data-written]")?.setAttribute("width", String(plan.x(written) + 20));
  box.querySelector("[data-caliper]")?.setAttribute("transform", `translate(${across.toFixed(1)} 0)`);
  box.querySelectorAll<SVGElement>("[data-role]").forEach((arc) => {
    arc.style.strokeOpacity = isOn(roles[Number(arc.dataset.role)], at) ? "1" : rest;
  });
  box.querySelectorAll<SVGElement>("[data-pen-of]").forEach((pen) => {
    const role = roles[Number(pen.dataset.penOf)];
    const on = isOn(role, at) && at < NOW;
    pen.style.opacity = on ? "1" : "0";
    if (on) pen.setAttribute("transform", `translate(${across.toFixed(1)} ${plan.height(role, across).toFixed(1)})`);
  });
  box.querySelectorAll<HTMLElement>("[data-mark]").forEach((mark) => {
    mark.style.opacity = Number(mark.dataset.mark) <= written ? "1" : "0";
  });
}

interface ChartProps {
  size: Size;
  plan: Plan;
  wide: boolean;
  life: PageContent["life"];
  locale: Locale;
  /** Called with the moment under the caliper. */
  onRead: (at: number) => void;
  reading: { year: number; text: string };
}

function Chart({ size, plan, wide, life, locale, onRead, reading }: ChartProps) {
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
        if (box.getBoundingClientRect().top > window.innerHeight * (wide ? 0.6 : 0.78)) return;
        start.current = ms;
      }
      const share = Math.min(1, (ms - start.current) / SWEEP_MS);
      const at = share === 1 ? NOW : plan.time(plan.x(NOW) * share);
      place.current = at;
      show(box, plan, at, at);
      onRead(at);
      done.current = share === 1;
    },
    [onRead, plan, wide],
  );
  const ref = usePulse<HTMLDivElement>(draw, -1);

  // Before the first reading there is nothing on the paper yet.
  useEffect(() => {
    const box = ref.current;
    if (!box || done.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (box.getBoundingClientRect().top > window.innerHeight * (wide ? 0.6 : 0.78)) show(box, plan, START, START);
  }, [plan, ref, wide]);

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
    take(plan.time((locale === "fa" ? 1 - along : along) * size.width));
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
  const ticks = Array.from({ length: last - first }, (_, i) => first + 1 + i);
  const clip = `written-${wide ? "wide" : "tall"}`;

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
      className={`career relative ${wide ? "hidden lg:block" : "lg:hidden"}`}
    >
      <svg
        viewBox={`0 0 ${size.width} ${size.height}`}
        className="block w-full overflow-visible rtl:-scale-x-100"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clip}>
            <rect data-written="" x="-20" y="-20" width={size.width + 40} height={size.height + 40} />
          </clipPath>
        </defs>
        {ticks.map((tick) => {
          const at = round(plan.x(timeOf(tick, locale)));
          const long = tick % 5 === 0 || tick === last;
          return (
            <Quiet
              key={tick}
              d={`M${at} ${size.axis - (long ? 12 : 7)}V${size.axis - 2}`}
              strokeOpacity={long ? 0.5 : 0.22}
            />
          );
        })}
        {plan.baselines.map(({ lead, d }) => (
          <Quiet key={lead} d={d} strokeOpacity="0.16" />
        ))}
        <g clipPath={`url(#${clip})`}>
          {plan.arcs.map(({ role, d }, i) => (
            <Quiet
              key={i}
              d={d}
              data-role={i}
              stroke={ink[role.subject]}
              strokeWidth={wide ? 2.5 : 2}
              style={{ strokeOpacity: role.to ? 0.8 : 1 }}
            />
          ))}
          {plan.dots.map(({ moment, x, y }) => (
            <g key={moment.title.en}>
              <Dot x={round(x)} y={round(y)} size={wide ? 11 : 9} stroke={ink[moment.subject]} />
              <Dot x={round(x)} y={round(y)} size={wide ? 5 : 4} stroke="#06070a" />
            </g>
          ))}
        </g>
        <g data-caliper="" transform={`translate(${plan.x(NOW)} 0)`}>
          <Quiet d={`M0 0V${size.axis - 14}`} strokeOpacity="0.35" />
          <Dot y={size.axis - 7} size={wide ? 24 : 32} stroke="#fff" strokeOpacity="0.16" />
          <Dot y={size.axis - 7} size={wide ? 10 : 12} stroke="#fff" />
        </g>
        <g data-now="" transform={`translate(${plan.x(NOW)} ${size.middle})`}>
          <Dot size={20} stroke="#fff" strokeOpacity="0.16" />
          <Dot size={9} stroke="#fff" />
        </g>
        {roles.map((role, i) => (
          <g key={i} data-pen-of={i} style={{ opacity: 0 }}>
            <Dot size={wide ? 7 : 6} stroke="#fff" />
          </g>
        ))}
      </svg>
      {wide &&
        roles.map(
          (role) =>
            role.mark && (
              <span
                key={role.mark.en}
                aria-hidden="true"
                data-mark={role.from}
                className="career-mark text-ink"
                style={{
                  insetInlineStart: `${(plan.x(role.from) / size.width) * 100}%`,
                  top: `${((size.base[role.subject] - size.lift - topLane(role) * size.step - 34) / size.height) * 100}%`,
                }}
              >
                {role.mark[locale]}
              </span>
            ),
        )}
      {ticks
        .filter((tick) => tick % 5 === 0 || tick === last)
        .map((tick) => (
          <span
            key={tick}
            aria-hidden="true"
            className="career-mark -translate-x-1/2 text-quiet rtl:translate-x-1/2"
            style={{
              insetInlineStart: `${(plan.x(timeOf(tick, locale)) / size.width) * 100}%`,
              top: `${(size.axis / size.height) * 100}%`,
            }}
          >
            {digits(tick, locale)}
          </span>
        ))}
    </div>
  );
}

interface Props {
  life: PageContent["life"];
  locale: Locale;
  heading: ReactNode;
}

/** The recording with its reading. On a phone the reading stands above it, clear of the finger. */
export function Career({ life, locale, heading }: Props) {
  const [time, setTime] = useState(NOW);
  // The reading follows by the month: often enough to be exact, seldom enough to be cheap.
  const read = useCallback((at: number) => setTime(Math.floor(at * 12) / 12), []);

  const leads = LEADS.map((lead) => ({ lead, rows: activeAt(time, locale, lead) }));
  const year = yearOf(time, locale);
  const text = [
    digits(year, locale),
    ...leads.flatMap(({ rows }) => rows.map((row) => [row.title, ...row.at].join(life.and))),
  ].join(". ");
  const chart = { life, locale, onRead: read, reading: { year, text } };

  return (
    <div className="flex flex-col">
      <div className="lg:flex lg:items-end lg:justify-between">
        <div>
          {heading}
          <p className="mt-3 text-quiet">{life.hint}</p>
        </div>
        <p className="career-year max-lg:mt-10" aria-hidden="true">
          {digits(year, locale)}
        </p>
      </div>
      <dl className="career-reading max-lg:mt-5 lg:order-1 lg:mt-14">
        {leads.map(({ lead, rows }) => (
          <div key={lead} className="max-lg:grid max-lg:grid-cols-[5.5rem_1fr] max-lg:gap-3">
            <dt className="flex items-center gap-2.5 self-start" style={{ color: rows.length ? ink[lead] : undefined }}>
              <span className="h-0.5 w-5 shrink-0 rounded-full bg-current max-lg:hidden" />
              <span className={rows.length ? "font-extrabold" : "text-quiet"}>{life.leads[lead]}</span>
            </dt>
            <dd className="min-w-0 space-y-1.5 lg:mt-3 lg:space-y-2.5">
              {rows.map((row) => (
                <p key={row.title}>
                  <span className="block text-ink">{row.title}</span>
                  {row.at.length > 0 && <span className="type-small block">{row.at.join(life.and)}</span>}
                </p>
              ))}
            </dd>
          </div>
        ))}
      </dl>
      <div className="max-lg:mt-4 lg:mt-12">
        <Chart {...chart} size={WIDE} plan={PLANS.wide} wide />
        <Chart {...chart} size={TALL} plan={PLANS.tall} wide={false} />
      </div>
    </div>
  );
}

/** The highest lane in use at the moment a named role begins, so its name clears the others. */
function topLane(role: Role) {
  const [from, to] = [role.from, role.from + 1.6];
  return Math.max(
    ...roles
      .filter((other) => other.subject === role.subject && other.from < to && (other.to ?? NOW) > from)
      .map((other) => LANES.get(other)!),
  );
}
