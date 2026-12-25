import type { PageContent } from "@/content/types";

export function MissingPage({ content }: { content: PageContent }) {
  const { missing, path } = content;

  return (
    <main className="page py-24">
      <h1 className="heading">{missing.heading}</h1>
      <p className="mt-3 max-w-text">{missing.body}</p>
      <a href={path} className="button mt-8">
        {missing.back}
      </a>
    </main>
  );
}
