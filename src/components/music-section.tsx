import { scoreReel } from "@/content/films";
import { songs, type Song } from "@/content/songs";
import type { Locale, PageContent } from "@/content/types";
import { Score } from "@/drawings/score";
import { SongDrawing } from "@/drawings/song";
import { ink } from "@/pulse/ink";
import { Rich } from "./rich";

function Title({ song, locale }: { song: Song; locale: Locale }) {
  return (
    <>
      <span lang="fa" className="song-title block font-extrabold text-ink">
        {song.title}
      </span>
      {locale === "en" && <span className="mt-1 block text-ink">{song.latin}</span>}
    </>
  );
}

/** His songs, under a drawing of the work he did on each of them. */
export function MusicSection({ content }: { content: PageContent }) {
  const { music, locale } = content;

  return (
    <section id="music" className="page pt-28 lg:pt-40">
      <h2 className="type-title max-w-[16em]">
        <Rich>{music.heading}</Rich>
      </h2>
      <p className="type-lead mt-5 max-w-[38rem]">{music.lead}</p>
      <div className="mt-12 lg:mt-16">
        <SongDrawing stages={music.stages} />
      </div>
      <ul className="strand mt-14 grid gap-x-12 gap-y-10 pt-8 sm:grid-cols-3 lg:mt-16" style={{ color: ink.music }}>
        {songs.map((song) => (
          <li key={song.latin} className="text-body">
            {song.href ? (
              <a href={song.href} className="group block">
                <Title song={song} locale={locale} />
                <span className="type-small mt-2 block">{song.note[locale]}</span>
                {song.year && <span className="type-small block text-quiet">{song.year[locale]}</span>}
                <span className="link mt-3 inline-block">{music.listen}</span>
              </a>
            ) : (
              <>
                <Title song={song} locale={locale} />
                <span className="type-small mt-2 block">{song.note[locale]}</span>
                {song.year && <span className="type-small block text-quiet">{song.year[locale]}</span>}
              </>
            )}
          </li>
        ))}
      </ul>

      <div className="mt-24 lg:mt-32 lg:grid lg:grid-cols-2 lg:gap-x-16">
        <h3 className="type-title">
          <Rich>{music.score.heading}</Rich>
        </h3>
        <p className="type-lead mt-5 max-w-[36rem] lg:mt-1">{music.score.body}</p>
      </div>
      <div className="relative mt-12 lg:mt-16">
        <Score play={music.score.play} stop={music.score.stop} />
        <p className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-1 sm:absolute sm:bottom-0 sm:end-0 sm:mt-0 sm:h-12">
          <a href={scoreReel} className="link inline-flex min-h-11 items-center">
            {music.score.reel}
          </a>
        </p>
      </div>
      <p lang="en" dir="ltr" className="type-small mt-6 text-quiet rtl:text-right">
        Reverb: Spokane Woman’s Club, OpenAIR library; EMT 140 plate, Greg Hopkins. Both CC BY.
      </p>
    </section>
  );
}
