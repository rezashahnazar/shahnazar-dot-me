import type { CSSProperties, ReactNode } from "react";
import { openCourses } from "@/content/course";
import type { PageContent } from "@/content/types";
import { Background } from "./background";
import { CourseCloser } from "./course-closer";
import { EndCard } from "./end-card";
import { Hero } from "./hero";
import { Jumps } from "./jumps";
import { JsonLd } from "./json-ld";
import { RoleWall } from "./role-wall";
import { SiteHeader } from "./site-header";
import { WorkWithMe } from "./work-with-me";
import { Works } from "./works";

/**
 * A part of the page below the first screen. The browser lays it out when it comes near, and
 * until then keeps its height free: about `phone` or `wide` pixels.
 *
 * No Suspense here: React would send the part hidden and let a script show it, and most
 * assistants' crawlers read the page without running scripts.
 */
const Later = ({ phone, wide, children }: { phone: number; wide: number; children: ReactNode }) => (
  <div className="later" style={{ "--phone": `${phone}px`, "--wide": `${wide}px` } as CSSProperties}>
    {children}
  </div>
);

/**
 * The opening says who he is. Then four parts, each on its own ground: what a visitor can ask
 * for, where he comes from, what he has made, and how to reach him.
 */
export function HomePage({ content }: { content: PageContent }) {
  const courses = openCourses();

  return (
    <>
      {courses.length > 0 && <CourseCloser />}
      <JsonLd content={content} />
      <Jumps />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-30 focus:bg-night focus:p-3"
      >
        {content.skipLink}
      </a>
      <SiteHeader content={content} />
      <main id="main">
        <Hero content={content} courses={courses} />
        <RoleWall label={content.roles.label} roles={content.roles.items} />
        <Later phone={courses.length === 2 ? 4200 : 3400} wide={courses.length === 2 ? 3050 : 2500}>
          <WorkWithMe content={content} courses={courses} />
        </Later>
        <Later phone={1430} wide={2300}>
          <Background content={content} />
        </Later>
        <Later phone={6600} wide={4400}>
          <Works content={content} />
        </Later>
      </main>
      <EndCard content={content} />
    </>
  );
}
