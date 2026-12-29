import Image from "next/image";
import type { Book } from "@/content/books";

export function BookShelf({ books }: { books: Book[] }) {
  return (
    <ul className="book-shelf">
      {books.map(({ title, at, note, period, href, cover }) => (
        <li key={href}>
          <a href={href} className="book">
            <span className="book-cover">
              <Image
                src={cover.image}
                alt=""
                sizes="(min-width: 768px) 280px, 172px"
                className="size-full object-cover"
                style={{ transform: `scale(${806 / cover.height})` }}
              />
            </span>
            <span className="book-info">
              <b className="book-title">{title}</b>
              <span className="type-small mt-2 block">{at}</span>
              <span className="type-small block text-quiet">{period}</span>
              {note && <span className="type-small mt-2 block text-[var(--teaching)]">{note}</span>}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
