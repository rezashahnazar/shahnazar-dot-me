import type { PageContent } from "@/content/types";
import { MotionControl } from "./motion-control";
import { Dots, Pair } from "./brand";
import { LeadOff } from "@/drawings/lead-off";

export function MissingPage({ content }: { content: PageContent }) {
  const { missing, path } = content;

  return (
    <main className="page flex min-h-dvh flex-col items-start justify-center py-24">
      <div className="mb-12 flex w-full items-center justify-between">
        <a href={path} className="flex min-h-11 items-center gap-2.5">
          <Dots state="open" className="h-4 text-gold" />
          <Pair name={content.hero.name} />
        </a>
        <MotionControl locale={content.locale} />
      </div>
      <LeadOff />
      <h1 className="type-title mt-12 font-extrabold lg:mt-16">{missing.heading}</h1>
      <p className="type-lead mt-4 max-w-[34rem]">{missing.body}</p>
      <a href={path} className="button button-gold mt-8">
        {missing.back}
      </a>
    </main>
  );
}
