import type { Entry, EntryGroup } from "@/content/types";

interface Props {
  group: EntryGroup;
  id?: string;
  /** Set when the titles are English on a Persian page. */
  latin?: boolean;
}

function EntryTitle({ entry, latin }: { entry: Entry; latin: boolean }) {
  const direction = latin ? { lang: "en", dir: "ltr" as const } : {};
  const className = "font-bold text-ink";

  return entry.href ? (
    <a
      href={entry.href}
      {...direction}
      className={`${className} underline decoration-quiet decoration-1 underline-offset-4 hover:decoration-current hover:decoration-2`}
    >
      {entry.title}
    </a>
  ) : (
    <span className={className}>{entry.title}</span>
  );
}

/** A heading beside a dated list. Work, study, teaching, books and papers all use it. */
export function EntrySection({ group, id, latin = false }: Props) {
  return (
    <section id={id} className="page scroll-mt-6 lg:grid lg:grid-cols-[4fr_8fr] lg:gap-12">
      <div>
        <h2 className="heading">{group.heading}</h2>
        {group.lead && <p className="mt-2">{group.lead}</p>}
      </div>
      <ul className="mt-6 space-y-6 lg:mt-1.5">
        {group.entries.map((entry) => (
          <li
            key={`${entry.period}-${entry.title}-${entry.at ?? ""}`}
            className="sm:grid sm:grid-cols-[8.5rem_1fr] sm:gap-6"
          >
            <p className="tabular-nums text-quiet">{entry.period}</p>
            <div className={latin ? "rtl:sm:text-right" : undefined}>
              <EntryTitle entry={entry} latin={latin} />
              {entry.at && <p {...(latin ? { lang: "en", dir: "ltr" } : {})} className="rtl:text-right">{entry.at}</p>}
              {entry.note && <p className="mt-0.5 max-w-text">{entry.note}</p>}
              {entry.earlier && (
                <ul className="mt-3 space-y-1">
                  {entry.earlier.map((role) => (
                    <li key={role.title} className="grid grid-cols-[7.5rem_1fr] gap-3">
                      <span className="tabular-nums text-quiet">{role.period}</span>
                      <span>{role.title}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
