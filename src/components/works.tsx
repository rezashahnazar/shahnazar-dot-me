import type { ReactNode } from "react";
import { fa } from "@/content/fa";
import { films as covers, scoreReel } from "@/content/films";
import { links } from "@/content/profile";
import { songs, type Song } from "@/content/songs";
import type { Entry, Locale, PageContent } from "@/content/types";
import { Artery, Nerve, Splice } from "@/drawings/papers";
import { Score } from "@/drawings/score";
import { SongDrawing } from "@/drawings/song";
import { Voices } from "@/drawings/voices";
import { BookShelf } from "./book-shelf";
import { FilmWall } from "./film-wall";
import { OpenCall } from "./open-call";
import { Index, Part, Room } from "./part";
import { Rich } from "./rich";

/** The drawing beside each paper, in the order of papers.ts. */
const SUBJECTS = [<Nerve key="nerve" />, <Artery key="artery" />, <Splice key="splice" />, <Splice key="skip" skip />];

/** One published thing: its title, where, and when. The same three ranks everywhere. */
function Facts({ entry, latin = false, children }: { entry: Entry; latin?: boolean; children?: ReactNode }) {
  const direction = latin ? { lang: "en", dir: "ltr" as const } : {};
  return (
    <a href={entry.href} className="group block">
      {children}
      <span
        {...direction}
        className="block font-extrabold leading-snug text-ink underline decoration-hair underline-offset-4 transition-colors group-hover:decoration-current rtl:text-right"
      >
        {entry.title}
      </span>
      <span {...direction} className="type-small mt-1 block rtl:text-right">
        {entry.at}
      </span>
      {entry.note && <span className="type-small block">{entry.note}</span>}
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

/** Part three. Five kinds of work, each in a room of the same build. */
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
            <p lang="en" dir="ltr" className="mt-6 text-sm text-quiet rtl:text-right">
              Reverb: Spokane Woman’s Club, OpenAIR library; EMT 140 plate, Greg Hopkins. Both CC BY.
            </p>
          </article>
        </Room>

        <Room id="publications" name={books.heading} note={books.lead && <p>{books.lead}</p>}>
          <div className="shelf-section gap-x-14 xl:grid xl:grid-cols-[1.15fr_1fr] xl:items-end">
            {/* The books are in Persian, so their spines are too, on both pages. */}
            <BookShelf titles={fa.books.entries.map((book) => book.title)} />
            <ul className="shelf-list mt-9 grid gap-x-10 gap-y-5 sm:grid-cols-2 xl:mt-0 xl:grid-cols-1">
              {books.entries.map((book) => (
                <li key={book.title}>
                  <Facts entry={book} />
                </li>
              ))}
            </ul>
          </div>
        </Room>

        <Room id="papers" name={papers.heading} note={papers.lead && <p>{papers.lead}</p>}>
          <ul className="grid gap-x-14 gap-y-9 xl:grid-cols-2">
            {papers.entries.map((paper, i) => (
              <li key={paper.href} className="grid grid-cols-[4.5rem_1fr] gap-5">
                <span className="aspect-square">{SUBJECTS[i]}</span>
                <Facts entry={paper} latin />
              </li>
            ))}
          </ul>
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
