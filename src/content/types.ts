export type Locale = "en" | "fa";

export interface Entry {
  period: string;
  title: string;
  /** Organisation, publisher or place. */
  at?: string;
  note?: string;
  href?: string;
  /** Earlier roles at the same place, newest first. */
  earlier?: { period: string; title: string }[];
}

export interface EntryGroup {
  heading: string;
  lead?: string;
  entries: Entry[];
}

export interface PageContent {
  locale: Locale;
  dir: "ltr" | "rtl";
  htmlLang: string;
  path: "/" | "/fa";
  meta: { title: string; description: string };
  skipLink: string;
  nav: { films: string; course: string; work: string; publications: string; contact: string };
  otherLanguage: { label: string; href: "/" | "/fa"; locale: Locale };
  themeLabel: string;
  hero: { name: string; lead: string; follow: string; write: string; courseLink: string };
  films: {
    casesHeading: string;
    casesLead: string;
    explainersHeading: string;
    explainersLead: string;
    all: string;
    approach?: string;
    disclaimer: string;
    /** Prefix for the accessible name of a cover link. */
    watch: string;
  };
  course: {
    heading: string;
    body: string;
    facts: { label: string; value: string }[];
    register: string;
  };
  work: EntryGroup;
  medicine: EntryGroup;
  teaching: EntryGroup;
  books: EntryGroup;
  papers: EntryGroup;
  talks: EntryGroup;
  contact: { heading: string; lead: string };
  missing: { heading: string; body: string; back: string };
}
