import { courseIsOpen } from "@/content/course";
import { explainers } from "@/content/films";
import { links } from "@/content/profile";
import type { PageContent } from "@/content/types";
import { CourseSection } from "./course-section";
import { EntrySection } from "./entry-section";
import { FilmShelf } from "./film-shelf";
import { Hero } from "./hero";
import { JsonLd } from "./json-ld";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function HomePage({ content }: { content: PageContent }) {
  const showCourse = courseIsOpen();
  const { films } = content;
  const courseSection = showCourse ? <CourseSection key="course" content={content} /> : null;

  const explainersSection = (
    <section key="explainers" aria-labelledby="explainers-heading">
      <div className="page pb-6">
        <h2 id="explainers-heading" className="heading">
          {films.explainersHeading}
        </h2>
        <p className="mt-2 max-w-text">{films.explainersLead}</p>
      </div>
      <div className="mx-auto max-w-page lg:px-8">
        <FilmShelf films={explainers} watch={films.watch} />
      </div>
      <div className="page mt-8 max-w-page space-y-4">
        {films.approach && <p className="max-w-text">{films.approach}</p>}
        <p className="max-w-text text-quiet">{films.disclaimer}</p>
        <p>
          <a href={`${links.instagram}reels/`} className="link">
            {films.all}
          </a>
        </p>
      </div>
    </section>
  );

  // The course is taught in Persian, so the Persian page shows it earlier.
  const middle =
    content.locale === "fa"
      ? [courseSection, explainersSection]
      : [explainersSection, courseSection];

  return (
    <>
      <JsonLd content={content} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-10 focus:bg-ground focus:p-3"
      >
        {content.skipLink}
      </a>
      <SiteHeader content={content} showCourse={showCourse} />
      <main id="main" className="space-y-20 lg:space-y-28">
        <Hero content={content} showCourse={showCourse} />
        {middle}
        <EntrySection group={content.medicine} />
        <EntrySection group={content.teaching} />
        <EntrySection id="work" group={content.work} />
        <EntrySection id="publications" group={content.books} />
        <EntrySection group={content.papers} latin />
        <EntrySection group={content.talks} />
      </main>
      <SiteFooter content={content} />
    </>
  );
}
