import { course } from "@/content/course";
import type { PageContent } from "@/content/types";
import { AgentLoop } from "./agent-loop";
import { Pair } from "./brand";
import { Rich } from "./rich";

function List({ heading, items }: { heading: string; items: string[] }) {
  return (
    <div>
      <h3>
        <b>{heading}</b>
      </h3>
      <ul className="points mt-3 space-y-2">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export function CourseSection({ content }: { content: PageContent }) {
  const text = content.course;

  return (
    <section id="course" aria-labelledby="course-title" className="relative overflow-hidden">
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
              <span className="text-xl">
                <Pair name={text.price[0]} value={text.price[1]} />
              </span>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[34rem] lg:max-w-none">
            <AgentLoop label={text.loopLabel} />
          </div>
        </div>

        <ol className="mt-16 grid gap-x-16 gap-y-12 lg:mt-20 lg:grid-cols-2">
          {text.sessions.map((session) => (
            <li key={session.title} className="border-t border-hair pt-7 sm:grid sm:grid-cols-[9.5rem_1fr] sm:gap-6">
              <p className="flex items-baseline gap-2.5 sm:block">
                <b className="block text-7xl leading-none tracking-tight rtl:tracking-normal">{session.date[0]}</b>
                <span className="text-lg text-quiet sm:mt-2 sm:block">{session.date[1]}</span>
              </p>
              <div className="mt-5 sm:mt-0">
                <p>
                  <Pair name={session.when[0]} value={session.when[1]} />
                </p>
                <h3 className="type-heading mt-2 font-extrabold">{session.title}</h3>
                <ul className="points mt-4 space-y-2">
                  {session.topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid gap-x-16 gap-y-10 border-t border-hair pt-7 lg:grid-cols-2">
          <List {...text.included} />
          <List {...text.needed} />
        </div>
      </div>
    </section>
  );
}
