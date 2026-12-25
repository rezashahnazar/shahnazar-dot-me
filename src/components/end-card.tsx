import { profiles, site } from "@/content/profile";
import type { PageContent } from "@/content/types";
import { EndCall } from "./end-call";

/** The last frame carries the films' stamp. Here the open call is an invitation to write. */
export function EndCard({ content }: { content: PageContent }) {
  const { end, hero } = content;

  return (
    <footer id="contact" className="page pb-14 pt-32 text-center lg:pb-20 lg:pt-52">
      <EndCall text={end} email={site.email} />
      <ul lang="en" dir="ltr" className="mt-20 flex flex-wrap justify-center gap-x-7 lg:mt-28">
        {profiles.map((profile) => (
          <li key={profile.href}>
            <a href={profile.href} rel="me noopener" className="inline-flex min-h-11 items-center transition-colors hover:text-ink">
              {profile.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-8">
        <b>{hero.name}</b>{" "}
        <span dir="ltr" className="inline-block text-quiet">
          @rezashahnazar
        </span>
      </p>
    </footer>
  );
}
