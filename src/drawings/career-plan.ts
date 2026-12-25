import { moments, roles, type Role } from "@/content/life";
import { still } from "@/pulse/ink";

/*
 * His career as a recording. Four leads on one true time scale: every role lifts its line off
 * the baseline on the day it began and lets it down on the day it ended, so roles held at the
 * same time run side by side. Whatever is still going on runs into one point, today.
 * A visitor reads it the way he reads an ECG: put the caliper on a moment and look at every lead.
 */
export type Lead = Role["subject"];
export const LEADS: Lead[] = ["medicine", "teaching", "software", "music"];
export const START = 2008.1;
export const NOW = 2026.98;
/** The last two years run at a higher paper speed, as an ECG is recorded to see detail. */
const FAST = 2025;
const SPEED = 2.6;
/** From here on, what still goes on runs together. */
const MEET = 2025.75;

export interface Size {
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
export const WIDE: Size = {
  width: 1184,
  height: 344,
  base: { medicine: 58, teaching: 174, software: 240, music: 302 },
  middle: 178,
  lift: 26,
  step: 9,
  ease: 26,
  axis: 328,
};
export const TALL: Size = {
  width: 350,
  height: 250,
  base: { medicine: 32, teaching: 112, software: 164, music: 206 },
  middle: 116,
  lift: 19,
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

export type Plan = ReturnType<typeof layout>;
export const PLANS = { wide: layout(WIDE), tall: layout(TALL) };

export const isOn = (role: Role, at: number) => role.from <= at && at < (role.to ?? Infinity);

/** Puts the caliper on a moment, with everything drawn up to `written`. */
export function show(box: Element, plan: Plan, at: number, written: number) {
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

/** The highest lane in use at the moment a named role begins, so its name clears the others. */
export function topLane(role: Role) {
  const [from, to] = [role.from, role.from + 1.6];
  return Math.max(
    ...roles
      .filter((other) => other.subject === role.subject && other.from < to && (other.to ?? NOW) > from)
      .map((other) => LANES.get(other)!),
  );
}
