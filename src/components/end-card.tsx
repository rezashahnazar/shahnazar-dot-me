import { profiles, site } from "@/content/profile";
import type { PageContent } from "@/content/types";
import { EndCall } from "./end-call";

/** The last frame carries the films' stamp. Here the open call is an invitation to write. */
export function EndCard({ content }: { content: PageContent }) {
  const { end, hero, help, nav } = content;

  return (
    <footer id="contact" data-part={nav.contact} data-ground="night" className="part flex min-h-svh items-center text-center">
      <div className="page">
        <EndCall text={end} email={site.email} />
        <ul lang="en" dir="ltr" className="mt-20 flex flex-wrap justify-center gap-x-7 lg:mt-28">
          {profiles.map((profile) => (
            <li key={profile.href}>
              <a href={profile.href} rel="me noopener" className="inline-flex min-h-11 min-w-6 items-center justify-center transition-colors hover:text-ink">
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
        {help.boundary && <p className="type-small mt-6 text-quiet">{help.boundary}</p>}
      </div>
    </footer>
  );
}
