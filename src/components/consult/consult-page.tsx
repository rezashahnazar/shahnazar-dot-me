import { consult } from "@/content/consult";
import { courseIsOpen } from "@/content/course";
import type { PageContent } from "@/content/types";
import { Turn } from "@/drawings/turn";
import { Dots, Pair } from "../brand";
import { CourseCloser } from "../course-closer";
import { LanguageLink } from "../language-link";
import { Rich } from "../rich";
import { ConsultJsonLd } from "./consult-json-ld";
import { Intake } from "./intake";

/** The page behind the one link he answers messages with. */
export function ConsultPage({ content }: { content: PageContent }) {
  const { locale, path, otherLanguage } = content;
  const text = consult[locale];
  const showCourse = courseIsOpen();

  return (
    <>
      {showCourse && <CourseCloser />}
      <ConsultJsonLd locale={locale} />
      <header className="page flex h-16 items-center justify-between">
        <a href={path} className="flex min-h-11 items-center gap-2.5 text-ink">
          <Dots state="open" className="h-4" />
          <Pair name={content.hero.name} />
        </a>
        <LanguageLink {...otherLanguage} href={consult[otherLanguage.locale].path} />
      </header>

      <main id="main" className="overflow-x-clip">
        <section className="page grid items-center gap-x-16 pt-6 lg:grid-cols-2 lg:pt-4">
          <div className="relative mx-auto w-full max-w-[24rem] max-lg:-mb-4 lg:order-1 lg:max-w-none">
            <div className="light-turn absolute -inset-[18%]" />
            <div className="relative aspect-[4/3] max-lg:aspect-[16/10]">
              <Turn />
            </div>
          </div>
          <div className="relative">
            <h1 className="type-title-card">
              <Rich>{text.heading}</Rich>
            </h1>
            <p className="type-lead mt-5 max-w-[32rem]">{text.lead}</p>
            <a href="#start" className="button button-ink mt-7 lg:hidden">
              {text.begin}
            </a>
          </div>
        </section>

        <section id="start" className="page scroll-mt-0 pt-14 lg:pt-20">
          <h2 className="type-title">
            <Rich>{text.which}</Rich>
          </h2>
          <Intake content={text} />
        </section>

        <section className="page pt-24 lg:pt-36">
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

        <section className="page grid gap-x-16 gap-y-20 pt-24 lg:grid-cols-2 lg:pt-36">
          <div>
            <h2 className="type-title">
              <Rich>{text.know.heading}</Rich>
            </h2>
            <ul className="mt-8 space-y-6 lg:mt-10">
              {text.know.items.map(([title, body]) => (
                <li key={title} className="max-w-[34rem]">
                  <b>{title}</b> {body}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="type-title">
              <Rich>{text.about.heading}</Rich>
            </h2>
            <p className="mt-8 max-w-[34rem] lg:mt-10">{text.about.body}</p>
            <a href={path} className="link mt-3 inline-flex min-h-11 items-center">
              {text.about.link}
            </a>
            {showCourse && (
              <div className="while-open mt-10 border-t border-hair pt-7">
                <p className="max-w-[34rem]">{text.course.text}</p>
                <a href={`${path}#course`} className="link mt-3 inline-flex min-h-11 items-center">
                  {text.course.link}
                </a>
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="page pb-14 pt-28 text-center lg:pb-20 lg:pt-40">
        <p lang="en" dir="ltr" className="flex flex-col items-center gap-5 text-ink">
          <Dots state="open" className="h-7" />
          <a href="#start" className="type-title font-extrabold">
            Your call.
          </a>
        </p>
      </footer>
    </>
  );
}
