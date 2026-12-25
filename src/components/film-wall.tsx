import Image from "next/image";
import type { Film } from "@/content/films";
import { Pair } from "./brand";

interface Props {
  films: Film[];
  watch: string;
}

/**
 * Four covers edge to edge, parted by the thin gutter of the films' split frames.
 * The films are in English in every language, so the captions stay English.
 */
export function FilmWall({ films, watch }: Props) {
  return (
      <ul
        lang="en"
        dir="ltr"
        className="mx-auto grid max-w-wall grid-cols-2 gap-x-1.5 gap-y-8 lg:grid-cols-4"
      >
        {films.map((film) => (
          <li key={film.href}>
            <a href={film.href} className="group block">
              <span className="block overflow-hidden">
                <Image
                  src={film.cover}
                  alt={film.title}
                  sizes="(min-width: 1600px) 400px, (min-width: 1024px) 25vw, 50vw"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
                />
              </span>
              <span className="relative block px-4 pt-4 sm:px-5">
                <span className="sr-only">{watch} </span>
                <Pair name={film.pair[0]} value={film.pair[1]} />
                <span className="type-small mt-1 block group-hover:text-ink">{film.line}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
  );
}
