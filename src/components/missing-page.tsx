import type { PageContent } from "@/content/types";
import { LeadOff } from "@/drawings/lead-off";

export function MissingPage({ content }: { content: PageContent }) {
  const { missing, path } = content;

  return (
    <main className="page flex min-h-dvh flex-col items-start justify-center py-24">
      <LeadOff />
      <h1 className="type-title mt-12 font-extrabold lg:mt-16">{missing.heading}</h1>
      <p className="type-lead mt-4 max-w-[34rem]">{missing.body}</p>
      <a href={path} className="button button-ink mt-8">
        {missing.back}
      </a>
    </main>
  );
}
