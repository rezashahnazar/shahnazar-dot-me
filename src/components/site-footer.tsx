import { profiles, site } from "@/content/profile";
import type { PageContent } from "@/content/types";

export function SiteFooter({ content }: { content: PageContent }) {
  const { contact } = content;

  return (
    <footer id="contact" className="page pb-16 pt-20 lg:pt-28">
      <div className="border-t border-hair pt-12">
        <h2 className="heading">{contact.heading}</h2>
        <p className="mt-3">
          {contact.lead}{" "}
          <a href={`mailto:${site.email}`} className="link" dir="ltr">
            {site.email}
          </a>
        </p>
        <ul className="mt-6 flex flex-wrap gap-x-6" lang="en">
          {profiles.map((profile) => (
            <li key={profile.href}>
              <a
                href={profile.href}
                rel="me noopener"
                className="inline-flex min-h-11 items-center text-body hover:text-ink hover:underline"
              >
                {profile.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
