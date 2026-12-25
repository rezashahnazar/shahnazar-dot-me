import { course } from "@/content/course";
import type { PageContent, Signed } from "@/content/types";
import { Icon } from "@/drawings/icons";
import { CourseLoop, SessionLoop } from "@/drawings/loops";
import { Pair } from "./brand";
import { Rich } from "./rich";

function SignedList({ heading, items }: { heading: string; items: Signed[] }) {
  return (
    <div>
      <h3>
        <b>{heading}</b>
      </h3>
      <ul className="mt-5 space-y-4">
        {items.map(([sign, text]) => (
          <li key={text} className="flex gap-4">
            <Icon sign={sign} />
            <span className="pt-0.5 rtl:-mt-0.5 rtl:pt-0">{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CourseSection({ content }: { content: PageContent }) {
  const text = content.course;

  return (
    <section id="course" aria-labelledby="course-title" className="relative mt-16 overflow-hidden lg:mt-24">
      <div className="light-loop absolute inset-0" />
      <div className="page relative py-16 lg:py-24">
        <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-2">
          <div>
            <p className="flex gap-2.5 text-ink">
              <span className="mt-[0.5em] size-2 shrink-0 rounded-full bg-gold rtl:mt-[0.7em]" />
              {text.status}
            </p>
            <h2 id="course-title" lang="en" dir="ltr" className="type-title mt-4 rtl:text-right">
              <Rich>{text.title}</Rich>
            </h2>
            <p className="type-lead mt-5 max-w-[34rem]">{text.body}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href={course.href} className="button button-gold h-14 px-8 text-lg">
                {text.register}
              </a>
              {text.price && (
                <span className="text-xl">
                  <Pair name={text.price[0]} value={text.price[1]} />
                </span>
              )}
            </div>
          </div>
          <div className="mx-auto w-full max-w-[34rem] lg:max-w-none">
            <CourseLoop label={text.loopLabel} />
          </div>
        </div>

        <ol className="mt-16 grid gap-x-16 gap-y-12 lg:mt-24 lg:grid-cols-2">
          {text.sessions.map((session, index) => (
            <li key={session.title} className="border-t border-hair pt-7">
              <div className="flex items-start justify-between gap-6">
                <p className="flex items-baseline gap-3">
                  <b className="text-7xl leading-none tracking-tight rtl:tracking-normal">{session.date[0]}</b>
                  <span className="text-lg text-quiet">{session.date[1]}</span>
                </p>
                <span className="size-20 lg:size-24">
                  <SessionLoop session={index === 0 ? 1 : 2} />
                </span>
              </div>
              <p className="mt-6">
                <Pair name={session.when[0]} value={session.when[1]} />
              </p>
              <h3 className="type-heading mt-2 font-extrabold">{session.title}</h3>
              <ul className="points mt-4 space-y-2">
                {session.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid gap-x-16 gap-y-12 border-t border-hair pt-8 lg:grid-cols-2">
          <SignedList {...text.included} />
          <SignedList {...text.needed} />
        </div>
      </div>
    </section>
  );
}
