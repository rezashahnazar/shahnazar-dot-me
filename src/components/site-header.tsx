"use client";

import { useEffect, useState } from "react";
import type { PageContent } from "@/content/types";
import { Dots, Pair } from "./brand";
import { LanguageLink } from "./language-link";
import { MotionControl } from "./motion-control";
import { SiteMenu } from "./site-menu";
import { SiteNav } from "./site-nav";

/**
 * Always says where a visitor is. It takes the ground of the part below it, the navigation's
 * dot stands under that part's name, and on a phone the name itself stands beside the mark.
 */
export function SiteHeader({ content }: { content: PageContent }) {
  const { hero, nav, path, otherLanguage } = content;
  const [part, setPart] = useState<{ id: string; name: string; ground: string }>();
  const items = [
    { href: "#help", label: nav.help },
    { href: "#background", label: nav.background },
    { href: "#works", label: nav.works },
    { href: "#contact", label: nav.contact },
  ];

  useEffect(() => {
    const parts = document.querySelectorAll<HTMLElement>("[data-part]");
    let observer: IntersectionObserver | undefined;

    /** Watches one line, the middle of the header, for the part that lies under it. */
    const watch = () => {
      observer?.disconnect();
      const below = new Set<HTMLElement>();
      observer = new IntersectionObserver(
        (entries) => {
          for (const { isIntersecting, target } of entries) {
            if (isIntersecting) below.add(target as HTMLElement);
            else below.delete(target as HTMLElement);
          }
          const here = [...below].at(-1);
          setPart(here && { id: here.id, name: here.dataset.part!, ground: here.dataset.ground! });
        },
        { rootMargin: `-32px 0px ${33 - window.innerHeight}px 0px` },
      );
      parts.forEach((one) => observer!.observe(one));
    };
    watch();
    window.addEventListener("resize", watch);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", watch);
    };
  }, []);

  return (
    <header className="site-header sticky top-0 z-20" data-ground={part?.ground ?? "night"} data-here={part?.id}>
      <div className="page flex h-16 items-center justify-between gap-1">
        <a href={path} className="flex min-h-11 items-center gap-2.5 text-ink">
          <Dots state="open" className="h-4 shrink-0 text-gold" />
          <Pair name={hero.name} className={`site-header-name max-[420px]:sr-only ${part ? "max-lg:sr-only" : ""}`} />
          {part && (
            <b aria-hidden="true" className="site-header-name max-[420px]:sr-only lg:hidden">
              {part.name}
            </b>
          )}
        </a>
        <div className="flex items-center gap-1 lg:gap-5">
          <SiteNav items={items} here={part && `#${part.id}`} />
          <MotionControl locale={content.locale} />
          <LanguageLink {...otherLanguage} />
          <SiteMenu label={nav.label} closeLabel={nav.close} items={items} />
        </div>
      </div>
    </header>
  );
}
