import Image from "next/image";
import { leadTwo } from "@/content/beat";
import { openCall } from "@/content/films";
import type { Role } from "@/content/types";
import { Pair } from "./brand";
import { Rich } from "./rich";

const n = (value: number) => value.toFixed(1);

/** One beat of lead II, edge to edge. */
function Beat() {
  const trace = leadTwo
    .map((mv, i) => `${i ? "L" : "M"}${n((i / (leadTwo.length - 1)) * 320 - 10)} ${n(205 - mv * 128)}`)
    .join("");

  return (
    <g fill="none" stroke="#45e68c" strokeLinejoin="round" strokeLinecap="round">
      <path d={trace} strokeWidth="13" strokeOpacity="0.16" />
      <path d={trace} strokeWidth="3.5" />
    </g>
  );
}

/** A signal passed down a branching network. One route is lit. */
function Network() {
  const levels = [1, 2, 4, 8].map((count, level) =>
    Array.from({ length: count }, (_, i) => [((i + 0.5) * 300) / count, 44 + level * 62] as const),
  );
  const lit = [0, 1, 2, 5];
  const links = levels.slice(1).flatMap((nodes, level) =>
    nodes.map(([x, y], i) => {
      const [px, py] = levels[level][i >> 1];
      return { d: `M${n(px)} ${py}C${n(px)} ${py + 34} ${n(x)} ${y - 34} ${n(x)} ${y}`, on: lit[level + 1] === i };
    }),
  );

  return (
    <g fill="none" strokeLinecap="round">
      <defs>
        <linearGradient id="route" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="44" y2="230">
          <stop offset="0" stopColor="#ffecaa" />
          <stop offset="0.4" stopColor="#f89638" />
          <stop offset="0.7" stopColor="#cc4696" />
          <stop offset="1" stopColor="#7a4ad0" />
        </linearGradient>
      </defs>
      {links.map((link) => (
        <path key={link.d} d={link.d} stroke="#fff" strokeOpacity="0.2" strokeWidth="2" />
      ))}
      {links
        .filter((link) => link.on)
        .map((link) => (
          <g key={link.d} stroke="url(#route)">
            <path d={link.d} strokeWidth="13" strokeOpacity="0.2" />
            <path d={link.d} strokeWidth="4" />
          </g>
        ))}
      {levels.flatMap((nodes, level) =>
        nodes.map(([x, y], i) => {
          const on = lit[level] === i;
          return (
            <circle
              key={`${level}-${i}`}
              cx={x}
              cy={y}
              r={on ? 7 : 5}
              fill={on ? "#f5f3ee" : "#07080b"}
              stroke={on ? "none" : "#7f7c88"}
              strokeWidth="2"
            />
          );
        }),
      )}
    </g>
  );
}

/** Two strands and their pairs: genetics, the subject he taught longest. */
function Helix() {
  const width = 62;
  const turn = 150;
  const strand = (phase: number) =>
    Array.from({ length: 71 }, (_, i) => {
      const y = -60 + i * 6;
      return `${i ? "L" : "M"}${n(150 + width * Math.sin((y / turn) * 2 * Math.PI + phase))} ${y}`;
    }).join("");
  const pairs = Array.from({ length: 21 }, (_, i) => {
    const y = -52 + i * 19;
    const reach = width * Math.sin((y / turn) * 2 * Math.PI);
    return { y, reach };
  });

  return (
    <g fill="none" strokeLinecap="round" transform="rotate(24 150 140)">
      {pairs.map(({ y, reach }) => (
        <g key={y} strokeWidth="3" strokeOpacity="0.55">
          <path d={`M${n(150 + reach)} ${y}H150`} stroke="#ff7059" />
          <path d={`M150 ${y}H${n(150 - reach)}`} stroke="#ffc857" />
        </g>
      ))}
      <path d={strand(Math.PI)} stroke="#ffc857" strokeWidth="13" strokeOpacity="0.14" />
      <path d={strand(Math.PI)} stroke="#ffc857" strokeWidth="4.5" />
      <path d={strand(0)} stroke="#ff7059" strokeWidth="13" strokeOpacity="0.16" />
      <path d={strand(0)} stroke="#ff7059" strokeWidth="4.5" />
    </g>
  );
}

const COVERS = {
  medicine: { light: "#0f2f33", drawing: <Beat /> },
  work: { light: "#241a3d", drawing: <Network /> },
  teaching: { light: "#3b1716", drawing: <Helix /> },
  films: { light: "#07080b", drawing: null },
};

/** What he does, as four covers of equal size. Each one opens its part of the page. */
export function RoleWall({ label, roles }: { label: string; roles: Role[] }) {
  return (
    <section aria-label={label}>
      <ul className="mx-auto grid max-w-wall grid-cols-2 gap-1.5 lg:grid-cols-4">
        {roles.map((role) => {
          const { light, drawing } = COVERS[role.id];
          return (
            <li key={role.id}>
              <a href={`#${role.id}`} className="group relative block aspect-[3/4] overflow-hidden bg-night">
                <span
                  className="absolute inset-0"
                  style={{ background: `radial-gradient(90% 62% at 50% 34%, ${light}, transparent)` }}
                />
                {drawing ? (
                  <svg
                    viewBox="0 0 300 400"
                    aria-hidden="true"
                    className="absolute inset-0 size-full transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
                  >
                    {drawing}
                  </svg>
                ) : (
                  <Image
                    src={openCall.art}
                    alt=""
                    sizes="(min-width: 1600px) 480px, (min-width: 1024px) 30vw, 60vw"
                    className="absolute inset-x-0 top-0 h-4/5 w-full object-cover object-[46%_0] transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
                  />
                )}
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night from-45% to-transparent px-4 pb-4 pt-24 sm:px-6 sm:pb-6 sm:pt-32">
                  <span className="type-cover block text-balance text-ink">
                    <Rich>{role.title}</Rich>
                  </span>
                  <span className="type-small mt-2 block">
                    <Pair name={role.pair[0]} value={role.pair[1]} />
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
