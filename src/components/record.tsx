import type { Entry, EntryGroup } from "@/content/types";
import type { Subject } from "@/pulse/ink";
import { RecordDisclosure } from "./record-disclosure";

function Item({ entry, latin }: { entry: Entry; latin: boolean }) {
  const direction = latin ? { lang: "en", dir: "ltr" as const } : {};

  return (
    <li>
      <p {...direction} className={`rtl:text-right ${latin ? "font-medium text-ink" : ""}`}>
        {entry.href ? (
          <a
            href={entry.href}
            className={`${latin ? "" : "font-extrabold"} text-ink underline decoration-hair underline-offset-4 transition-colors hover:decoration-gold`}
          >
            {entry.title}
          </a>
        ) : (
          <b>{entry.title}</b>
        )}
      </p>
      {entry.at && (
        <p {...direction} className="type-small mt-1 rtl:text-right">
          {entry.at}
        </p>
      )}
      {entry.note && <p className="type-small mt-0.5">{entry.note}</p>}
      <p className="type-small mt-0.5 text-quiet">{entry.period}</p>
      {entry.proof && (
        <p className="type-small mt-1.5">
          <a
            href={entry.proof.href}
            className="text-ink underline decoration-hair underline-offset-4 transition-colors hover:decoration-gold"
          >
            {entry.proof.label}
          </a>
        </p>
      )}
      {entry.earlier && (
        <ul className="type-small mt-4 space-y-1 border-s-2 border-hair ps-4">
          {entry.earlier.map((role) => (
            <li key={role.title}>
              <bdi>{role.title}</bdi> <bdi className="text-quiet">{role.period}</bdi>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

interface Props {
  id?: string;
  subject: Subject;
  group: EntryGroup;
  latin?: boolean;
  /** Open on phones too. Every column is open on a wide screen. */
  open?: boolean;
}

/** One column of dated facts: study, teaching, work, books, papers or talks. */
export function RecordColumn({ id, subject, group, latin = false, open = false }: Props) {
  const list = (entries: Entry[]) =>
    entries.map((entry) => (
      <Item key={`${entry.title}${entry.at ?? ""}${entry.period}`} entry={entry} latin={latin} />
    ));

  return (
    <RecordDisclosure
      id={id}
      subject={subject}
      open={open}
      heading={
        <h2 className="type-heading">
          <b>{group.heading}</b>
          {group.lead && <span className="text-quiet"> {group.lead}</span>}
        </h2>
      }
    >
      <ul className="space-y-6">{list(group.entries)}</ul>
      {group.more && (
        <details className="group/more mt-6">
          <summary className="link inline-flex min-h-11 cursor-pointer items-center group-open/more:hidden">
            {group.more.label}
          </summary>
          <ul className="space-y-6">{list(group.more.entries)}</ul>
        </details>
      )}
    </RecordDisclosure>
  );
}
