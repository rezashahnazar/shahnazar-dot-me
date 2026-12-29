import type { ReactNode } from "react";
import type { Course } from "@/content/course";
import type { PageContent, Signed } from "@/content/types";
import { Filmstrip } from "@/drawings/filmstrip";
import { Icon } from "@/drawings/icons";
import { CourseLoop, SessionLoop } from "@/drawings/loops";
import { Turn } from "@/drawings/turn";
import { Pair } from "./brand";
import { Invitations } from "./invitations";
import { Index, Part } from "./part";
import { Rich } from "./rich";

interface PanelProps {
  id: string;
  light: string;
  drawing: ReactNode;
  /** One line above the title, for something that is on right now. */
  now?: string;
  title: ReactNode;
  titleProps?: { lang: string; dir: "ltr" };
  body: string;
  action: ReactNode;
  className: string;
}

/** A door: the drawing above, then what it is, then the one button that opens it. */
const Panel = ({ id, light, drawing, now, title, titleProps, body, action, className }: PanelProps) => (
  <article id={id} aria-labelledby={`${id}-title`} data-ground="night" className={`panel flex flex-col ${className}`}>
    <div className={`absolute inset-0 ${light}`} />
    <div className="relative flex grow items-center justify-center px-6 pt-8 lg:px-10 lg:pt-10">{drawing}</div>
    <div className="relative px-6 pb-7 pt-6 lg:px-10 lg:pb-10">
      {now && (
        <p className="mb-3 flex gap-2.5 text-ink">
          <span className="mt-[0.5em] size-2 shrink-0 rounded-full bg-gold rtl:mt-[0.7em]" />
          {now}
        </p>
      )}
      <h3 id={`${id}-title`} {...titleProps} className="type-panel rtl:text-right">
        {title}
      </h3>
      <p className="mt-4 max-w-[34rem]">{body}</p>
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">{action}</div>
    </div>
  </article>
);

function SignedList({ heading, items }: { heading: string; items: Signed[] }) {
  return (
    <div>
      <h5>
        <b>{heading}</b>
      </h5>
      <ul className="mt-4 space-y-3.5">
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

function Registration({ course, content }: { course: Course; content: PageContent }) {
  const { register, price } = content[course.id];
  return (
    <>
      <a href={course.href} className="button button-ink h-14 px-6 text-lg" aria-describedby={`${course.id}-title`}>
        {register}
      </a>
      {price && (
        <span className="text-lg text-ink">
          <b>{price[0]}</b> {price[1]}
        </span>
      )}
    </>
  );
}

function Syllabus({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <details className={`group/more mt-5 border-b border-hair ${className}`}>
      <summary className="flex min-h-[4rem] cursor-pointer items-center justify-between gap-4 text-ink">
        <h4 className="text-lg">
          <b>{label}</b>
        </h4>
        <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5 shrink-0" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round">
          <path d="M3 10h14" />
          <path d="M10 3v14" className="group-open/more:hidden" />
        </svg>
      </summary>
      <div className="grid gap-x-16 gap-y-8 pb-12 pt-4 lg:grid-cols-2">{children}</div>
    </details>
  );
}

function CourseDetails({ text }: { text: PageContent["course"] }) {
  return (
    <Syllabus label={text.more} className="while-course">
      {text.sessions.map((session, index) => (
        <div key={session.title}>
          <div className="flex items-start justify-between gap-6">
            <p className="flex items-baseline gap-3">
              <b className="text-5xl leading-none tracking-tight rtl:tracking-normal">{session.date[0]}</b>
              <span className="text-lg text-quiet">{session.date[1]}</span>
            </p>
            <span className="size-16">
              <SessionLoop session={index === 0 ? 1 : 2} />
            </span>
          </div>
          <p className="mt-4">
            <Pair name={session.when[0]} value={session.when[1]} />
          </p>
          <h5 className="mt-1 text-xl font-extrabold text-ink">{session.title}</h5>
          <ul className="points mt-3 space-y-1.5">
            {session.topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </div>
      ))}
      <SignedList {...text.included} />
      <SignedList {...text.needed} />
    </Syllabus>
  );
}

/** Part one. Consulting and open courses, then six reasons to write. */
export function WorkWithMe({ content, courses }: { content: PageContent; courses: Course[] }) {
  const { help, course: text, storytelling, nav } = content;
  const course = courses.find(({ id }) => id === "course");
  const film = courses.find(({ id }) => id === "storytelling");
  const { visit, doors, invite } = help;

  return (
    <Part
      id="help"
      name={nav.help}
      ground="paper"
      heading={help.heading}
      beside={
        <Index
          items={[
            { href: `#${visit.id}`, label: doors.visit },
            ...(course ? [{ href: "#course", label: doors.course, className: "while-course" }] : []),
            ...(film ? [{ href: "#storytelling", label: doors.storytelling, className: "while-storytelling" }] : []),
            { href: "#invite", label: doors.invite },
          ]}
        />
      }
    >
      <div className="mt-10 flex flex-col gap-5 lg:mt-16 lg:flex-row">
        <Panel
          id={visit.id}
          className="lg:flex-[7]"
          light="light-turn"
          drawing={
            <div className="aspect-[4/3] w-full max-w-[21rem] max-lg:-my-4 lg:max-w-[33rem]">
              <Turn />
            </div>
          }
          title={<Rich>{visit.title}</Rich>}
          body={visit.body}
          action={
            <a href={visit.page.href} className="button button-gold h-14 px-8 text-lg">
              {visit.page.label}
            </a>
          }
        />
        {course && (
          <Panel
            id="course"
            className="while-course lg:flex-[5]"
            light="light-loop"
            drawing={
              <div className="w-full max-w-[22rem]">
                <CourseLoop label={text.loopLabel} />
              </div>
            }
            now={text.status}
            title={<Rich>{text.title}</Rich>}
            titleProps={{ lang: "en", dir: "ltr" }}
            body={text.body}
            action={<Registration course={course} content={content} />}
          />
        )}
      </div>
      {course && <CourseDetails text={text} />}

      {film && (
        <div className="while-storytelling mt-10">
          <Panel
            id={film.id}
            className="lg:flex-row lg:items-center lg:[&>div:last-child]:w-1/2"
            light="light-loop"
            drawing={
              <div className="aspect-[4/3] w-full max-w-[27rem] lg:mb-10">
                <Filmstrip />
              </div>
            }
            now={storytelling.status}
            title={<Rich>{storytelling.title}</Rich>}
            body={storytelling.body}
            action={<Registration course={film} content={content} />}
          />
          <Syllabus label={storytelling.more}>
            <ul className="points space-y-2">
              {storytelling.topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
            <p>{storytelling.audience}</p>
          </Syllabus>
        </div>
      )}

      <section id="invite" aria-labelledby="invite-title" className="scroll-mt-4 pt-16 lg:pt-28">
        <h3 id="invite-title" className="type-panel">
          <Rich>{invite.heading}</Rich>
        </h3>
        <p className="mt-3">{invite.note}</p>
        <Invitations items={help.items} write={help.write} />
      </section>
    </Part>
  );
}
