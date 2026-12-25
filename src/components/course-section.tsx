import { course } from "@/content/course";
import type { PageContent } from "@/content/types";

export function CourseSection({ content }: { content: PageContent }) {
  const text = content.course;

  return (
    <section id="course" aria-labelledby="course-heading" className="page">
      <div className="border-y border-hair py-12 lg:grid lg:grid-cols-[7fr_5fr] lg:gap-16 lg:py-16">
        <div>
          <p className="text-quiet">{text.heading}</p>
          <h2 id="course-heading" lang="en" dir="ltr" className="heading mt-2 text-start rtl:text-right">
            {/* Keep "Self-Improving" and "Multi-Agent" whole when the title wraps. */}
            {course.title.split(" ").map((word) => (
              <span key={word}>
                <span className="whitespace-nowrap">{word}</span>{" "}
              </span>
            ))}
          </h2>
          <p className="mt-5 max-w-text">{text.body}</p>
          <a href={course.href} className="button mt-8">
            {text.register}
          </a>
        </div>
        <dl className="mt-10 space-y-5 lg:mt-0">
          {text.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-quiet">{fact.label}</dt>
              <dd className="text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
