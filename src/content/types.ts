import type { Book } from "./books";
import type { Paper } from "./papers";
import type { Sign } from "@/drawings/icons";

export type Locale = "en" | "fa";

export interface Position {
  title: string;
  period: string;
}

export interface Entry extends Position {
  /** Organisation, publisher or place. */
  at?: string;
  note?: string;
  href?: string;
  /** An independent record of the same fact. */
  proof?: { label: string; href: string };
  /** Earlier roles at the same place, newest first. */
  earlier?: Position[];
}

export interface EntryGroup {
  heading: string;
  lead?: string;
  entries: Entry[];
  /** Entries kept behind a "more" button. */
  more?: { label: string; entries: Entry[] };
}

/** One of the four covers under the opening frame. */
export interface Role {
  /** The section it opens. */
  id: "medicine" | "work" | "teaching" | "films";
  title: string;
  pair: [name: string, value: string];
}

/** One reason to write to him, named the way the person asking would name it. */
/** Each service has its own drawing, so the names are fixed. */
export type Service =
  | "ai-in-medicine"
  | "ai-agent-workshops"
  | "ai-products"
  | "medical-films"
  | "ecg-teaching"
  | "talks"
  | "private-sessions";

export interface HelpItem {
  id: Service;
  title: string;
  body: string;
  projectLink?: string;
  /** Subject line of the email it opens. */
  subject: string;
}

/** A line with the sign that stands beside it. */
export type Signed = [sign: Sign, text: string];

export interface Session {
  date: [day: string, month: string];
  when: [weekday: string, hours: string];
  title: string;
  topics: string[];
}

/**
 * Headings follow the covers: one sentence in two weights. `**word**` is heavy and
 * `[word]` is heavy and gold. Gold marks one phrase per sentence, never more.
 */
export interface PageContent {
  locale: Locale;
  dir: "ltr" | "rtl";
  htmlLang: string;
  path: "/" | "/fa";
  meta: { title: string; description: string };
  skipLink: string;
  /** The four parts of the page, in order. The headings on the page use the same words. */
  nav: { label: string; close: string; help: string; background: string; works: string; contact: string };
  otherLanguage: { label: string; href: "/" | "/fa"; locale: Locale };
  hero: {
    name: string;
    byline: string;
    title: string;
    write: string;
    follow: string;
  };
  roles: { label: string; items: Role[] };
  /** Part one: what a visitor can ask him for, the nearest first. */
  help: {
    heading: string;
    /** The doors of this part, as links. */
    doors: { visit: string; storytelling: string; course: string; invite: string };
    /** A visit for your work has a page and a panel of its own. */
    visit: HelpItem & { page: { href: string; label: string } };
    invite: { heading: string; note: string };
    items: HelpItem[];
    write: string;
    boundary?: string;
  };
  /** Part two: who he is, in plain sentences. People and search engines quote this. */
  background: { heading: string; about: string };
  /** Part three: what he has made. */
  works: { heading: string };
  films: {
    heading: string;
    all: string;
    /** Start of every cover link's accessible name. */
    watch: string;
    approach?: string;
    disclaimer: string;
  };
  storytelling: {
    notice: string;
    status: string;
    title: string;
    body: string;
    price?: [amount: string, currency: string];
    register: string;
    more: string;
    topics: string[];
    audience: string;
  };
  course: {
    notice: string;
    status: string;
    title: string;
    body: string;
    /** Shown on the Persian page only. */
    price?: [amount: string, currency: string];
    register: string;
    loopLabel: string;
    /** Opens the two sessions, what is included and what is needed. */
    more: string;
    sessions: Session[];
    included: { heading: string; items: Signed[] };
    needed: { heading: string; items: Signed[] };
  };
  /** The dates are in life.ts. */
  life: {
    heading: string;
    leads: Record<"medicine" | "teaching" | "software" | "music", string>;
    hint: string;
    /** The accessible name of the years, which work like a slider. */
    slider: string;
    /** Names of the two arrows on phones. */
    earlier: string;
    later: string;
    /** What stands between two schools in one row. */
    and: string;
  };
  medicine: EntryGroup;
  teaching: EntryGroup;
  work: EntryGroup;
  books: Omit<EntryGroup, "entries"> & { entries: Book[] };
  papers: Omit<EntryGroup, "entries"> & { entries: Paper[] };
  talks: EntryGroup;
  /** The songs are in songs.ts. `stages` name the five parts of the drawing. */
  music: {
    heading: string;
    lead: string;
    stages: string[];
    listen: string;
    score: { heading: string; body: string; play: string; stop: string; reel: string };
  };
  end: {
    email: string;
    copy: string;
    manual: string;
    copied: string;
    telegram: string;
    /** Persian page only. The number opens a message, because he asks for one before a call. */
    phone?: { number: string; note: string };
  };
  missing: { heading: string; body: string; back: string };
}
