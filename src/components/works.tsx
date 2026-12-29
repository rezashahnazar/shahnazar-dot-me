import type { ReactNode } from "react";
import { textDirection } from "@/lib/direction";
import { films as covers, scoreReel } from "@/content/films";
import { syncope } from "@/content/syncope";
import { links } from "@/content/profile";
import { songs, type Song } from "@/content/songs";
import type { Entry, Locale, PageContent } from "@/content/types";
import { Score } from "@/drawings/score";
import { SongDrawing } from "@/drawings/song";
import { Voices } from "@/drawings/voices";
import { BookShelf } from "./book-shelf";
import { FilmWall } from "./film-wall";
import { OpenCall } from "./open-call";
import { Index, Part, Room } from "./part";
import { Research } from "./research";
import { SyncopeProject } from "./syncope-project";
import { Rich } from "./rich";

function Facts({ entry, children }: { entry: Entry; children?: ReactNode }) {
  return (
    <a href={entry.href} className="group block">
      {children}
      <span
        {...textDirection(entry.title)}
        className="link block leading-snug group-hover:decoration-current text-start"
      >
        {entry.title}
      </span>
      <span {...textDirection(entry.at ?? "")} className="type-small mt-1 block text-start">
        {entry.at}
      </span>
      {entry.note && <span {...textDirection(entry.note)} className="type-small block text-start">{entry.note}</span>}
      <span className="type-small block text-quiet">{entry.period}</span>
    </a>
  );
}

function SongFacts({ song, locale, listen }: { song: Song; locale: Locale; listen: string }) {
  const facts = (
    <>
      <span lang="fa" className="song-title block font-extrabold text-ink">
        {song.title}
      </span>
      {locale === "en" && <span className="block text-ink">{song.latin}</span>}
      <span className="type-small mt-1 block">{song.note[locale]}</span>
      {song.year && <span className="type-small block text-quiet">{song.year[locale]}</span>}
    </>
  );
  if (!song.href) return facts;
  return (
    <a href={song.href} className="group block">
      {facts}
      <span className="link mt-2 inline-block">{listen}</span>
    </a>
  );
}

/** Part three. Six kinds of work, each in a room of the same build. */
export function Works({ content }: { content: PageContent }) {
  const { works, films, music, books, papers, talks, locale, nav } = content;

  return (
    <Part
      id="works"
      name={nav.works}
      ground="paper"
      heading={works.heading}
      beside={
        <Index
          items={[
            { href: "#syncopeai", label: syncope[locale].name },
            { href: "#films", label: films.heading },
            { href: "#music", label: music.heading },
            { href: "#publications", label: books.heading },
            { href: "#papers", label: papers.heading },
            { href: "#conversations", label: talks.heading },
          ]}
        />
      }
    >
      <div className="mt-12 lg:mt-20">
        <SyncopeProject locale={locale} />
        <Room
          id="films"
          name={films.heading}
          note={
            <>
              {films.approach && (
                <p>
                  <Rich>{films.approach}</Rich>
                </p>
              )}
              <a href={`${links.instagram}reels/`} className="link mt-2 inline-flex min-h-11 items-center">
                {films.all}
              </a>
            </>
          }
        >
          <OpenCall />
          <FilmWall films={covers} watch={films.watch} />
          <p className="type-small mt-6 text-quiet">{films.disclaimer}</p>
        </Room>

        <Room id="music" name={music.heading} note={<p>{music.lead}</p>}>
          <SongDrawing stages={music.stages} />
          <ul className="mt-9 grid gap-x-10 gap-y-7 sm:grid-cols-3">
            {songs.map((song) => (
              <li key={song.latin}>
                <SongFacts song={song} locale={locale} listen={music.listen} />
              </li>
            ))}
          </ul>
          <article data-ground="night" className="panel mt-12 px-6 pb-7 pt-7 lg:px-10 lg:pb-9 lg:pt-10">
            <h4 className="type-panel">
              <Rich>{music.score.heading}</Rich>
            </h4>
            <p className="mt-4 max-w-[40rem]">{music.score.body}</p>
            <div className="relative mt-10">
              <Score play={music.score.play} stop={music.score.stop} />
              <p className="mt-3 sm:absolute sm:bottom-0 sm:end-0 sm:mt-0 sm:h-12">
                <a href={scoreReel} className="link inline-flex min-h-11 items-center">
                  {music.score.reel}
                </a>
              </p>
            </div>
            <p lang="en" dir="ltr" className="mt-6 text-sm text-quiet text-start">
              Reverb: Spokane Woman’s Club, OpenAIR library; EMT 140 plate, Greg Hopkins. Both CC BY.
            </p>
          </article>
        </Room>

        <Room id="publications" name={books.heading} note={books.lead && <p>{books.lead}</p>}>
          <BookShelf books={books.entries} />
        </Room>

        <Room id="papers" name={papers.heading} note={papers.lead && <p>{papers.lead}</p>}>
          <Research papers={papers.entries} locale={locale} />
        </Room>

        <Room id="conversations" name={talks.heading} note={talks.lead && <p>{talks.lead}</p>}>
          <ul className="grid gap-x-14 gap-y-10 sm:grid-cols-2">
            {talks.entries.map((talk, i) => (
              <li key={talk.href}>
                <Facts entry={talk}>
                  <span className="voices mb-3 block aspect-[400/72]" dir="ltr">
                    <Voices height={72} offset={i * 49 + 9} />
                  </span>
                </Facts>
              </li>
            ))}
          </ul>
        </Room>
      </div>
    </Part>
  );
}
