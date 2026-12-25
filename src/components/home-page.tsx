import { courseIsOpen } from "@/content/course";
import type { PageContent } from "@/content/types";
import { CourseSection } from "./course-section";
import { EndCard } from "./end-card";
import { FilmsSection } from "./films-section";
import { HelpSection } from "./help-section";
import { Hero } from "./hero";
import { JsonLd } from "./json-ld";
import { RecordColumn } from "./record";
import { RoleWall } from "./role-wall";
import { SiteHeader } from "./site-header";

export function HomePage({ content }: { content: PageContent }) {
  const showCourse = courseIsOpen();

  return (
    <>
      <JsonLd content={content} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-30 focus:bg-night focus:p-3"
      >
        {content.skipLink}
      </a>
      <SiteHeader content={content} showCourse={showCourse} />
      <main id="main">
        <Hero content={content} showCourse={showCourse} />
        <RoleWall label={content.roles.label} roles={content.roles.items} />
        <HelpSection help={content.help} />
        {showCourse && <CourseSection content={content} />}
        <div className="page pt-16 lg:space-y-12 lg:pt-20">
          <div id="background" className="grid gap-x-12 lg:grid-cols-3">
            <RecordColumn id="medicine" group={content.medicine} open />
            <RecordColumn id="work" group={content.work} />
            <RecordColumn id="teaching" group={content.teaching} />
          </div>
          <div id="publications" className="grid gap-x-12 lg:grid-cols-3">
            <RecordColumn group={content.books} />
            <RecordColumn group={content.papers} latin />
            <RecordColumn group={content.talks} />
          </div>
        </div>
        <FilmsSection films={content.films} />
      </main>
      <EndCard content={content} />
    </>
  );
}
