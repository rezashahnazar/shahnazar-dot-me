import Image from "next/image";
import type { Film } from "@/content/films";

interface Props {
  films: Film[];
  /** Prefix for each link's accessible name, in the page's language. */
  watch: string;
  /** True for the shelf in the first screen, whose covers load at once. */
  eager?: boolean;
}

/** The films are in English in every language, so the captions stay English. */
export function FilmShelf({ films, watch, eager = false }: Props) {
  return (
    <ul className="shelf lg:px-0">
      {films.map((film) => (
        <li key={film.href}>
          <a href={film.href} className="group block" aria-label={`${watch} ${film.title}`}>
            <Image
              src={film.cover}
              alt=""
              sizes="(min-width: 1024px) 220px, 42vw"
              loading={eager ? "eager" : "lazy"}
              className="aspect-[3/4] w-full rounded-lg object-cover"
            />
            <span
              lang="en"
              dir="ltr"
              className="mt-2.5 block text-start text-[0.9375rem] leading-snug text-body group-hover:text-ink group-hover:underline"
            >
              {film.line}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
