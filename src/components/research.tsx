import type { Paper } from "@/content/papers";
import { textDirection } from "@/lib/direction";
import type { Locale } from "@/content/types";
import { Artery, Nerve, Splice } from "@/drawings/papers";

const illustrations = {
  nerve: <Nerve />,
  artery: <Artery />,
  joined: <Splice />,
  skipped: <Splice skip />,
};

export function Research({ papers, locale }: { papers: Paper[]; locale: Locale }) {
  return (
    <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
      {papers.map((paper) => (
        <li key={paper.href}>
          <a href={paper.href} className="research group block">
            <div className="research-art" data-ground="night" data-subject={paper.subject}>
              <div>
                <b className="block"><bdi {...textDirection(paper.figure[locale])}>{paper.figure[locale]}</bdi></b>
                <span className="mt-2 block">{paper.caption[locale]}</span>
              </div>
              <div className="research-drawing" dir="ltr">{illustrations[paper.subject]}</div>
            </div>
            <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-quiet">
              {paper.kind[locale]}
              <span aria-hidden="true" className="size-1 rounded-full bg-current" />
              <time dateTime={paper.period}>{paper.period}</time>
              <svg aria-hidden="true" viewBox="0 0 20 20" className="ms-auto size-5 text-gold" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M4 16 16 4M5 4h11v11" />
              </svg>
            </div>
            <h4 className="mt-2 text-balance text-xl font-extrabold leading-snug group-hover:underline group-focus-visible:underline">
              {paper.question[locale]}
            </h4>
            <div lang="en" dir="ltr" className="mt-4 text-left">
              <p className="leading-snug">{paper.title}</p>
              <p className="type-small mt-2 text-quiet">{paper.at}</p>
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}
