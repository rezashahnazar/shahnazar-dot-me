import { profiles, site } from "@/content/profile";
import type { PageContent } from "@/content/types";
import { Dots } from "./brand";

/** The last frame carries the films' stamp. Here the open call is an invitation to write. */
export function EndCard({ content }: { content: PageContent }) {
  const { end, hero } = content;

  return (
    <footer id="contact" className="page pb-14 pt-28 text-center lg:pb-20 lg:pt-40">
      <p lang="en" dir="ltr" className="type-heading flex items-center justify-center gap-3 text-ink">
        <Dots state="open" className="h-6" />
        <b>Your call.</b>
      </p>
      <p className="mt-6">{end.email}</p>
      <a
        href={`mailto:${site.email}`}
        dir="ltr"
        className="type-email mt-2 inline-block text-ink underline decoration-hair decoration-2 underline-offset-[0.25em] transition-colors hover:decoration-gold"
      >
        {site.email}
      </a>
      <ul lang="en" dir="ltr" className="mt-12 flex flex-wrap justify-center gap-x-7">
        {profiles.map((profile) => (
          <li key={profile.href}>
            <a
              href={profile.href}
              rel="me noopener"
              className="inline-flex min-h-11 items-center hover:text-ink"
            >
              {profile.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-12">
        <b>{hero.name}</b>{" "}
        <span dir="ltr" className="inline-block text-quiet">
          @rezashahnazar
        </span>
      </p>
    </footer>
  );
}
