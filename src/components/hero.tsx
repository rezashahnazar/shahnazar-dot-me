import Image from "next/image";
import portrait from "@/assets/portrait.webp";
import { caseFilms } from "@/content/films";
import { links, site } from "@/content/profile";
import type { PageContent } from "@/content/types";
import { FilmShelf } from "./film-shelf";

interface Props {
  content: PageContent;
  showCourse: boolean;
}

/**
 * Name, portrait and case films in one composition. The photo ends exactly on the
 * edge of the band that holds the covers, so its cut never shows between them.
 */
export function Hero({ content, showCourse }: Props) {
  const { hero, films, path } = content;

  return (
    <div className="overflow-x-clip">
      <div className="page relative">
        <Image
          src={portrait}
          alt={hero.name}
          priority
          sizes="(min-width: 1024px) 544px, (min-width: 640px) 352px, 52vw"
          className="pointer-events-none absolute bottom-0 -end-3 w-[52vw] max-w-[15rem] sm:end-4 sm:max-w-[22rem] lg:end-4 lg:w-[34rem] lg:max-w-none"
        />

        <div className="relative pt-7 sm:pt-12 lg:pt-16 rtl:lg:pt-28">
          <h1 className="display max-w-[6.3em] rtl:max-w-none">{hero.name}</h1>
          <p className="mt-4 max-w-[27rem] text-lg leading-snug text-ink sm:mt-6 sm:max-w-[22rem] sm:text-xl sm:leading-snug lg:max-w-[29rem] rtl:leading-relaxed">
            {hero.lead}
          </p>
          <div className="mt-5 flex items-center gap-5 sm:mt-7">
            <a href={links.instagram} className="button">
              {hero.follow}
            </a>
            <a href={`mailto:${site.email}`} className="link inline-flex min-h-11 items-center">
              {hero.write}
            </a>
          </div>
          {showCourse && (
            <a href={`${path}#course`} className="link mt-1 inline-flex min-h-11 items-center sm:mt-3">
              {hero.courseLink}
            </a>
          )}
        </div>

        <div id="films" className="relative max-w-[47%] pb-6 pt-14">
          <h2 className="heading">{films.casesHeading}</h2>
          <p className="mt-2 max-w-[24rem]">{films.casesLead}</p>
        </div>
      </div>

      <div className="bg-stage pb-10 pt-5 sm:pt-8 lg:pb-14">
        <div className="mx-auto max-w-page lg:px-8">
          <FilmShelf films={caseFilms} watch={films.watch} eager />
        </div>
      </div>
    </div>
  );
}
