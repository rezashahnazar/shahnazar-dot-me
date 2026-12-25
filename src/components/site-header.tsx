import type { PageContent } from "@/content/types";
import { LanguageLink } from "./language-link";
import { ThemeToggle } from "./theme";

interface Props {
  content: PageContent;
  showCourse: boolean;
}

export function SiteHeader({ content, showCourse }: Props) {
  const { nav, path, otherLanguage, themeLabel } = content;
  const items = [
    { id: "films", label: nav.films },
    ...(showCourse ? [{ id: "course", label: nav.course }] : []),
    { id: "work", label: nav.work },
    { id: "publications", label: nav.publications },
    { id: "contact", label: nav.contact },
  ];

  return (
    <header className="page flex items-center justify-between pt-3">
      <nav className="-ms-2 hidden md:block">
        <ul className="flex">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`${path}#${item.id}`}
                className="inline-flex min-h-11 items-center px-2 text-body hover:text-ink hover:underline lg:px-3"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="ms-auto flex items-center gap-1">
        <LanguageLink {...otherLanguage} />
        <ThemeToggle label={themeLabel} />
      </div>
    </header>
  );
}
