import type { ReactNode } from "react";
import { digits, roles, timeOf, yearOf } from "@/content/life";
import type { Locale } from "@/content/types";
import { Dot, Quiet, ink } from "@/pulse/ink";
import { round } from "@/pulse/motion";
import { NOW, START, type Plan, type Size } from "./career-plan";

interface Props {
  name: string;
  size: Size;
  plan: Plan;
  locale: Locale;
  /** Sizes of strokes and dots, larger where a mouse reads than where a thumb does. */
  bold: boolean;
  children?: ReactNode;
}

export const percent = (part: number, whole: number) => `${(part / whole) * 100}%`;

/** The four leads on their paper, with the years below. Both layouts draw the same recording. */
export function Recording({ name, size, plan, locale, bold, children }: Props) {
  const last = yearOf(NOW, locale);
  const first = yearOf(START, locale);
  const ticks = Array.from({ length: last - first }, (_, i) => first + 1 + i);
  const isLong = (tick: number) => tick % 5 === 0 || tick === last;

  return (
    <>
      <svg
        viewBox={`0 0 ${size.width} ${size.height}`}
        preserveAspectRatio="none"
        className="career-paper block w-full overflow-visible rtl:-scale-x-100"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={`written-${name}`}>
            <rect data-written="" x="-20" y="-20" width={size.width + 40} height={size.height + 40} />
          </clipPath>
        </defs>
        {ticks.map((tick) => {
          const at = round(plan.x(timeOf(tick, locale)));
          return (
            <Quiet
              key={tick}
              d={`M${at} ${size.axis - (isLong(tick) ? 12 : 7)}V${size.axis - 2}`}
              strokeOpacity={isLong(tick) ? 0.5 : 0.22}
            />
          );
        })}
        {plan.baselines.map(({ lead, d }) => (
          <Quiet key={lead} d={d} strokeOpacity="0.16" />
        ))}
        <g clipPath={`url(#written-${name})`}>
          {plan.arcs.map(({ role, d }, i) => (
            <Quiet
              key={i}
              d={d}
              data-role={i}
              stroke={ink[role.subject]}
              strokeWidth={bold ? 2.5 : 2}
              style={{ strokeOpacity: role.to ? 0.8 : 1 }}
            />
          ))}
          {plan.dots.map(({ moment, x, y }) => (
            <g key={moment.title.en}>
              <Dot x={round(x)} y={round(y)} size={bold ? 11 : 9} stroke={ink[moment.subject]} />
              <Dot x={round(x)} y={round(y)} size={bold ? 5 : 4} stroke="var(--night)" />
            </g>
          ))}
        </g>
        <g data-caliper="" transform={`translate(${plan.x(NOW)} 0)`}>
          <Quiet d={`M0 0V${size.axis - 14}`} strokeOpacity="0.35" />
          <Dot y={size.axis - 7} size={bold ? 24 : 28} stroke="var(--pen)" strokeOpacity="0.16" />
          <Dot y={size.axis - 7} size={bold ? 10 : 11} stroke="var(--pen)" />
        </g>
        <g data-now="" transform={`translate(${plan.x(NOW)} ${size.middle})`}>
          <Dot size={20} stroke="var(--pen)" strokeOpacity="0.16" />
          <Dot size={9} stroke="var(--pen)" />
        </g>
        {roles.map((role, i) => (
          <g key={i} data-pen-of={i} style={{ opacity: 0 }}>
            <Dot size={bold ? 7 : 6} stroke="var(--pen)" />
          </g>
        ))}
      </svg>
      {children}
      {ticks.filter(isLong).map((tick) => (
        <span
          key={tick}
          aria-hidden="true"
          className="career-mark -translate-x-1/2 text-quiet rtl:translate-x-1/2"
          style={{ insetInlineStart: percent(plan.x(timeOf(tick, locale)), size.width), top: percent(size.axis, size.height) }}
        >
          {digits(tick, locale)}
        </span>
      ))}
    </>
  );
}
