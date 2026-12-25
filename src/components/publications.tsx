import type { ReactNode } from "react";
import { fa } from "@/content/fa";
import type { Entry, EntryGroup, PageContent } from "@/content/types";
import { Artery, Nerve, Splice } from "@/drawings/papers";
import { Voices } from "@/drawings/voices";
import { ink, type Subject } from "@/pulse/ink";
import { BookShelf } from "./book-shelf";

/** The drawing beside each paper, in the order of papers.ts. */
const SUBJECTS = [<Nerve key="nerve" />, <Artery key="artery" />, <Splice key="splice" />, <Splice key="skip" skip />];

const Heading = ({ group, subject }: { group: EntryGroup; subject: Subject }) => (
  <h2 className="strand type-heading pt-6" style={{ color: ink[subject] }}>
    <b>{group.heading}</b>
    {group.lead && <span className="text-quiet"> {group.lead}</span>}
  </h2>
);

function Facts({ entry, latin = false, children }: { entry: Entry; latin?: boolean; children?: ReactNode }) {
  const direction = latin ? { lang: "en", dir: "ltr" as const } : {};
  return (
    <a href={entry.href} className="group block">
      {children}
      <span
        {...direction}
        className={`block text-ink underline decoration-hair underline-offset-4 transition-colors group-hover:decoration-gold rtl:text-right ${latin ? "font-medium" : "font-extrabold"}`}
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

/** Books on a shelf, papers with their subject drawn, and interviews as two voices. */
export function Publications({ content }: { content: PageContent }) {
  return (
    <div id="publications" className="space-y-16 pt-6 lg:space-y-24 lg:pt-0">
      <section className="shelf-section">
        <Heading group={content.books} subject="teaching" />
        <div className="mt-8 gap-x-16 lg:mt-10 lg:grid lg:grid-cols-[7fr_5fr] lg:items-end">
          {/* The books are in Persian, so their spines are too, on both pages. */}
          <BookShelf titles={fa.books.entries.map((book) => book.title)} />
          <ul className="shelf-list mt-10 space-y-5 lg:mt-0">
            {content.books.entries.map((book) => (
              <li key={book.title}>
                <Facts entry={book} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="grid gap-x-16 gap-y-16 lg:grid-cols-[7fr_5fr]">
        <section>
          <Heading group={content.papers} subject="medicine" />
          <ul className="mt-8 space-y-9">
            {content.papers.entries.map((paper, i) => (
              <li key={paper.href} className="grid grid-cols-[4.5rem_1fr] gap-6 sm:grid-cols-[6rem_1fr] sm:gap-8">
                <span className="aspect-square">{SUBJECTS[i]}</span>
                <Facts entry={paper} latin />
              </li>
            ))}
          </ul>
        </section>
        <section>
          <Heading group={content.talks} subject="teaching" />
          <ul className="mt-8 space-y-10">
            {content.talks.entries.map((talk, i) => (
              <li key={talk.href}>
                <Facts entry={talk}>
                  <span className="voices mb-4 block aspect-[400/72]" dir="ltr">
                    <Voices height={72} offset={i * 37 + 9} />
                  </span>
                </Facts>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
