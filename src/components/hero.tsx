import Image from "next/image";
import set from "@/assets/hero-set.webp";
import portrait from "@/assets/portrait.webp";
import type { Course } from "@/content/course";
import { links, site } from "@/content/profile";
import type { PageContent } from "@/content/types";
import { EcgHalo } from "./ecg-halo";
import { HeroStage } from "./hero-stage";
import { Rich } from "./rich";

interface Props {
  content: PageContent;
  courses: Course[];
}

/** The opening frame, built like the films' covers: a set, a trace, him, then the words. */
export function Hero({ content, courses }: Props) {
  const { hero } = content;

  return (
    <section className="hero relative -mt-16 flex flex-col justify-end overflow-hidden lg:justify-center">
      <HeroStage>
        <Image src={set} alt="" fill loading="eager" sizes="100vw" className="hero-set object-cover" />
        <div className="hero-figure absolute">
          <EcgHalo>
            <Image
              src={portrait}
              alt={hero.name}
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 860px, 130vw"
              className="w-full"
            />
          </EcgHalo>
        </div>
        <div className="hero-shade absolute inset-0" />
      </HeroStage>

      <div className="page relative pb-7 lg:pb-0 lg:pt-10">
        <h1 className="hero-title">
          <span className="type-title-card block max-w-[7.5em]">
            <Rich>{hero.title}</Rich>
          </span>
          <span className="type-heading mt-4 block">{hero.byline}</span>
        </h1>
        <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 lg:mt-9">
          <a href={`mailto:${site.email}`} className="button button-ink">
            {hero.write}
          </a>
          <a href={links.instagram} className="link inline-flex min-h-11 items-center">
            {hero.follow}
          </a>
        </div>
        {courses.map(({ id }) => (
          <a
            key={id}
            href={`#${id}`}
            className={`while-${id} flex min-h-11 w-fit items-center gap-2.5 text-ink transition-colors hover:text-gold first-of-type:mt-2 lg:first-of-type:mt-5`}
          >
            <span className="size-2 shrink-0 rounded-full bg-gold" />
            {content[id].notice}
          </a>
        ))}
      </div>
    </section>
  );
}
