import { consult } from "@/content/consult";
import { openCourses } from "@/content/course";
import type { PageContent } from "@/content/types";
import { Turn } from "@/drawings/turn";
import { MotionControl } from "../motion-control";
import { Dots, Pair, SkipLink } from "../brand";
import { CourseCloser } from "../course-closer";
import { LanguageLink } from "../language-link";
import { Rich } from "../rich";
import { ConsultJsonLd } from "./consult-json-ld";
import { Intake } from "./intake";

/** The page behind the one link he answers messages with. */
export function ConsultPage({ content }: { content: PageContent }) {
  const { locale, path, otherLanguage } = content;
  const text = consult[locale];
  const courses = openCourses();

  return (
    <>
      {courses.length > 0 && <CourseCloser />}
      <ConsultJsonLd locale={locale} />
      <SkipLink label={content.skipLink} />
      <header className="page flex h-16 items-center justify-between">
        <a href={path} className="flex min-h-11 items-center gap-2.5 text-ink">
          <Dots state="open" className="h-4 shrink-0 text-gold" />
          <Pair className="max-[360px]:sr-only" name={content.hero.name} />
        </a>
        <div className="flex items-center gap-1 lg:gap-5">
          <MotionControl locale={locale} />
          <LanguageLink {...otherLanguage} href={consult[otherLanguage.locale].path} />
        </div>
      </header>

      <main id="main" className="overflow-x-clip">
        <section className="page grid items-center gap-x-16 pt-6 lg:grid-cols-2 lg:pt-4">
          <div className="relative mx-auto w-full max-w-[24rem] max-lg:-mb-4 lg:order-1 lg:max-w-none">
            <div className="light-turn pointer-events-none absolute -inset-[18%]" />
            <div className="relative aspect-[4/3] max-lg:aspect-[16/10]">
              <Turn />
            </div>
          </div>
          <div className="relative">
            <h1 className="type-title-card">
              <Rich>{text.heading}</Rich>
            </h1>
            <p className="type-lead mt-5 max-w-[32rem]">{text.lead}</p>
            <a href="#intake" className="button button-gold mt-7">
              {text.begin}
            </a>
          </div>
        </section>

        <section id="intake" className="page pt-14 lg:pt-20">
          <h2 className="type-title">
            <Rich>{text.which}</Rich>
          </h2>
          <p className="mt-3">{text.whichNote}</p>
          <Intake content={text} doctor={content.hero} />
        </section>

        <section className="page pt-[var(--section)]">
          <h2 className="type-title">
            <Rich>{text.ways.heading}</Rich>
          </h2>
          <ul className="mt-10 grid gap-x-12 gap-y-10 lg:mt-14 lg:grid-cols-3">
            {text.ways.items.map((way) => (
              <li key={way.id} className="flex flex-col items-start border-t border-hair pt-6">
                <h3 className="type-heading">
                  <b>{way.title}</b>
                </h3>
                <p className="mb-3 mt-3 max-w-[24rem]">{way.body}</p>
                <a href={`#${way.id}`} className="link mt-auto inline-flex min-h-11 items-center">
                  {text.ways.choose}
                  <span className="sr-only">: {way.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="page pt-[var(--section)]">
          <h2 className="type-title">
            <Rich>{text.steps.heading}</Rich>
          </h2>
          <ol className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {text.steps.items.map(([title, body]) => (
              <li key={title} className="border-t border-hair pt-6">
                <h3 className="type-heading">
                  <b>{title}</b>
                </h3>
                <p className="mt-3">{body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="page pt-[var(--section)] lg:grid lg:grid-cols-2 lg:gap-x-16">
          <h2 className="type-title">
            <Rich>{text.about.heading}</Rich>
          </h2>
          <div>
            <p className="type-lead mt-5 max-w-[34rem] lg:mt-1">{text.about.body}</p>
            <a href={path} className="link mt-4 inline-flex min-h-11 items-center">
              {text.about.link}
            </a>
            {courses.some(({ id }) => id === "storytelling") && (
              <p className="while-storytelling mt-8 max-w-[34rem] border-t border-hair pt-7">
                <a href={`${path}#storytelling`} className="link">
                  {content.storytelling.notice}
                </a>
              </p>
            )}
            {courses.some(({ id }) => id === "course") && (
              <p className="while-course mt-8 max-w-[34rem] border-t border-hair pt-7">
                {text.course.text}{" "}
                <a href={`${path}#course`} className="link">
                  {text.course.link}
                </a>
              </p>
            )}
          </div>
        </section>
      </main>

      <footer className="page pb-14 pt-28 text-center lg:pb-20 lg:pt-40">
        <p lang="en" dir="ltr" className="flex flex-col items-center gap-5 text-ink">
          <Dots state="open" className="h-7" />
          <a href="#intake" className="link type-title">
            Your call.
          </a>
        </p>
      </footer>
    </>
  );
}
