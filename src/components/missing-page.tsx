import type { PageContent } from "@/content/types";
import { Dots } from "./brand";

export function MissingPage({ content }: { content: PageContent }) {
  const { missing, path } = content;

  return (
    <main className="page flex min-h-dvh flex-col items-start justify-center py-24">
      <Dots state="open" className="h-6 text-ink" />
      <h1 className="type-title mt-6 font-extrabold">{missing.heading}</h1>
      <p className="type-lead mt-4 max-w-[34rem]">{missing.body}</p>
      <a href={path} className="button button-ink mt-8">
        {missing.back}
      </a>
    </main>
  );
}
