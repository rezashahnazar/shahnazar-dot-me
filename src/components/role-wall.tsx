"use client";

import Image from "next/image";
import { useRef } from "react";
import montage from "@/assets/clips/montage.webp";
import type { Role } from "@/content/types";
import { CoverBeat, CoverHelix, CoverNetwork } from "@/drawings/covers";
import { Pair } from "./brand";
import { Clip, useAmbient } from "./clip";
import { Rich } from "./rich";

/** Eight beats from the films, cut on the beat. */
function Montage() {
  const ref = useRef<HTMLVideoElement>(null);
  useAmbient(ref);
  return (
    <span className="absolute inset-0 block overflow-hidden">
      <Image
        src={montage}
        alt=""
        fill
        sizes="(min-width: 1920px) 480px, (min-width: 1024px) 25vw, 50vw"
        className="object-cover"
      />
      <Clip name="montage" videoRef={ref} className="absolute inset-0 size-full object-cover" />
    </span>
  );
}

const COVERS = {
  medicine: { light: "#0e2c2c", drawing: <CoverBeat /> },
  work: { light: "#221c3d", drawing: <CoverNetwork /> },
  teaching: { light: "#33181a", drawing: <CoverHelix /> },
  films: { light: "#07080b", drawing: <Montage /> },
};

/**
 * What he does, as four covers of equal size. The words stand at the top, so all four can be
 * read on the first screen, and the drawings run on below its edge.
 */
export function RoleWall({ label, roles }: { label: string; roles: Role[] }) {
  return (
    <section aria-label={label} className="covers relative">
      <ul className="mx-auto grid max-w-wall grid-cols-2 gap-1.5 lg:grid-cols-4">
        {roles.map((role) => {
          const { light, drawing } = COVERS[role.id];
          return (
            <li key={role.id}>
              <a href={`#${role.id}`} className="cover group relative block aspect-[3/4] overflow-hidden bg-night">
                <span
                  className="absolute inset-0"
                  style={{ background: `radial-gradient(90% 62% at 50% 64%, ${light}, transparent)` }}
                />
                <span
                  className={`cover-drawing ${role.id === "films" ? "top-[16%]" : "translate-y-[32%] lg:translate-y-[24%]"}`}
                >
                  {drawing}
                </span>
                <span className="absolute inset-x-0 top-0 bg-gradient-to-b from-night from-40% to-transparent px-5 pb-16 pt-4 sm:px-6 sm:pt-6">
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
