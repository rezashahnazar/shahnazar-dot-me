import { Suspense, type ReactNode } from "react";
import { courseIsOpen } from "@/content/course";
import type { PageContent } from "@/content/types";
import { Career } from "@/drawings/career";
import { CourseCloser } from "./course-closer";
import { CourseSection } from "./course-section";
import { EndCard } from "./end-card";
import { FilmsSection } from "./films-section";
import { HelpSection } from "./help-section";
import { Hero } from "./hero";
import { Jumps } from "./jumps";
import { JsonLd } from "./json-ld";
import { MusicSection } from "./music-section";
import { Publications } from "./publications";
import { RecordColumn } from "./record";
import { Rich } from "./rich";
import { RoleWall } from "./role-wall";
import { SiteHeader } from "./site-header";

/**
 * A part of the page below the first screen. The browser lays it out when it comes near, and
 * React wakes it on its own, so a phone never does the work of the whole page at once.
 */
const Later = ({ className = "", children }: { className?: string; children: ReactNode }) => (
  <div className={`later ${className}`.trim()}>
    <Suspense>{children}</Suspense>
  </div>
);

export function HomePage({ content }: { content: PageContent }) {
  const showCourse = courseIsOpen();

  return (
    <>
      {showCourse && <CourseCloser />}
      <JsonLd content={content} />
      <Jumps />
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
        <Later>
          <HelpSection help={content.help} />
        </Later>
        {showCourse && (
          <Later className="while-open">
            <CourseSection content={content} />
          </Later>
        )}
        <Later>
          <section id="background" className="page pt-24 lg:pt-32">
            <Career
              life={content.life}
              locale={content.locale}
              heading={
                <h2 className="type-title">
                  <Rich>{content.life.heading}</Rich>
                </h2>
              }
            />
            <div className="mt-14 grid gap-x-12 lg:mt-20 lg:grid-cols-3">
              <RecordColumn id="medicine" subject="medicine" group={content.medicine} />
              <RecordColumn id="work" subject="software" group={content.work} />
              <RecordColumn id="teaching" subject="teaching" group={content.teaching} />
            </div>
          </section>
        </Later>
        <Later>
          <div className="page">
            <Publications content={content} />
          </div>
        </Later>
        <Later>
          <MusicSection content={content} />
        </Later>
        <Later>
          <FilmsSection films={content.films} />
        </Later>
      </main>
      <EndCard content={content} />
    </>
  );
}
