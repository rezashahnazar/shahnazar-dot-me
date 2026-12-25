import { films as covers } from "@/content/films";
import { links } from "@/content/profile";
import type { PageContent } from "@/content/types";
import { FilmWall } from "./film-wall";
import { OpenCall } from "./open-call";
import { Rich } from "./rich";

/** The films, as one part of the page: the newest case to answer, then four more. */
export function FilmsSection({ films }: { films: PageContent["films"] }) {
  return (
    <section id="films" className="pt-24 lg:pt-32">
      <div className="page">
        <h2 className="type-title max-w-[17em]">
          <Rich>{films.heading}</Rich>
        </h2>
        {films.approach && (
          <p className="type-lead mt-5 max-w-[44rem]">
            <Rich>{films.approach}</Rich>
          </p>
        )}
      </div>
      <OpenCall />
      <FilmWall films={covers} watch={films.watch} />
      <div className="page mt-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
        <p className="text-quiet">{films.disclaimer}</p>
        <a href={`${links.instagram}reels/`} className="link inline-flex min-h-11 items-center">
          {films.all}
        </a>
      </div>
    </section>
  );
}
