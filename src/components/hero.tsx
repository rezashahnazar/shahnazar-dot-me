import Image from "next/image";
import set from "@/assets/hero-set.webp";
import portrait from "@/assets/portrait.webp";
import { links, site } from "@/content/profile";
import type { PageContent } from "@/content/types";
import { EcgHalo } from "./ecg-halo";
import { Rich } from "./rich";

interface Props {
  content: PageContent;
  showCourse: boolean;
}

/** The opening frame, built like the films' covers: a set, a trace, him, then the words. */
export function Hero({ content, showCourse }: Props) {
  const { hero } = content;

  return (
    <section className="hero relative -mt-16 flex flex-col justify-end overflow-hidden lg:justify-center">
      <Image
        src={set}
        alt=""
        fill
        loading="eager"
        sizes="100vw"
        className="hero-set pointer-events-none object-cover"
      />
      <div className="hero-figure pointer-events-none absolute">
        <EcgHalo className="hero-halo absolute left-[43.2%] top-[36%] aspect-square w-[98%] -translate-x-1/2 -translate-y-1/2" />
        <Image
          src={portrait}
          alt={hero.name}
          preload
          fetchPriority="high"
          sizes="(min-width: 1024px) 860px, 130vw"
          className="relative w-full"
        />
      </div>
      <div className="hero-shade pointer-events-none absolute inset-0" />

      <div className="page relative pb-12 lg:pb-0 lg:pt-10">
        <h1>
          <span className="type-title-card block max-w-[7.5em]">
            <Rich>{hero.title}</Rich>
          </span>
          <span className="type-heading mt-4 block">{hero.byline}</span>
        </h1>
        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 lg:mt-9">
          <a href={`mailto:${site.email}`} className="button button-ink">
            {hero.write}
          </a>
          <a href={links.instagram} className="link inline-flex min-h-11 items-center">
            {hero.follow}
          </a>
        </div>
        {showCourse && (
          <a
            href="#course"
            className="mt-3 inline-flex min-h-11 items-center gap-2.5 text-ink hover:text-gold lg:mt-5"
          >
            <span className="size-2 rounded-full bg-gold" />
            {hero.courseNotice}
          </a>
        )}
      </div>
    </section>
  );
}
