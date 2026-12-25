import type { PageContent } from "@/content/types";
import { Dots, Pair } from "./brand";
import { LanguageLink } from "./language-link";
import { SiteMenu } from "./site-menu";
import { SiteNav } from "./site-nav";

interface Props {
  content: PageContent;
  showCourse: boolean;
}

export function SiteHeader({ content, showCourse }: Props) {
  const { hero, nav, path, otherLanguage } = content;
  const items = [
    { href: "#help", label: nav.help },
    ...(showCourse ? [{ href: "#course", label: nav.course, className: "while-open" }] : []),
    { href: "#background", label: nav.background },
    { href: "#publications", label: nav.publications },
    { href: "#music", label: nav.music },
    { href: "#films", label: nav.films },
    { href: "#contact", label: nav.contact },
  ];

  return (
    <header className="site-header sticky top-0 z-20">
      <div className="page flex h-16 items-center justify-between gap-6">
        <a href={path} className="flex min-h-11 items-center gap-2.5 text-ink">
          <Dots state="open" className="h-4" />
          <Pair name={hero.name} className="site-header-name" />
        </a>
        <div className="flex items-center gap-4 lg:gap-7">
          <SiteNav items={items} />
          <LanguageLink {...otherLanguage} />
          <SiteMenu label={nav.label} items={items} />
        </div>
      </div>
    </header>
  );
}
