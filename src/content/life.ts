import type { Subject } from "@/pulse/ink";
import type { Locale } from "./types";

type Text = Record<Locale, string>;

/** A role with its true dates, as decimal years. No end means it goes on today. */
export interface Role {
  subject: Exclude<Subject, "paper" | "films">;
  from: number;
  to?: number;
  title: Text;
  at?: Text;
  /** A short name written on the drawing itself, where there is room. */
  mark?: Text;
}

/** Something that happened once. */
export interface Moment {
  subject: Role["subject"];
  on: number;
  title: Text;
}

/** A month as a decimal year. Spring dates stand in April, on the right side of the Persian new year. */
const on = (year: number, month = 7) => year + (month - 1) / 12;

const teacher = { en: "Genetics and biostatistics teacher", fa: "دبیر آمار زیستی و ژنتیک" };
const director = { en: "Olympiad programme director", fa: "مدیر علمی المپیاد زیست‌شناسی" };
const digikala = { en: "Digikala", fa: "دیجی‌کالا" };

export const roles: Role[] = [
  {
    subject: "medicine",
    from: on(2009, 10),
    to: on(2016, 9),
    title: { en: "Medical student", fa: "دانشجوی پزشکی" }, // new
    at: { en: "Tehran University of Medical Sciences", fa: "دانشگاه علوم پزشکی تهران" },
    mark: { en: "Medical school", fa: "پزشکی عمومی" },
  },
  {
    subject: "medicine",
    from: on(2018, 9),
    to: on(2022, 12),
    title: { en: "Cardiology resident", fa: "دستیار تخصصی قلب و عروق" }, // new
    at: { en: "Tehran Heart Center", fa: "مرکز قلب تهران" },
    mark: { en: "Cardiology", fa: "تخصص قلب و عروق" },
  },
  {
    subject: "medicine",
    from: on(2026, 8),
    title: { en: "SyncopeAI", fa: "SyncopeAI (سنکوپ‌یار)" },
    at: { en: "Research project, Tehran Heart Center", fa: "پروژهٔ پژوهشی، مرکز قلب تهران" },
  },
  {
    subject: "teaching",
    from: on(2009, 8),
    to: on(2012, 5),
    title: { en: "National olympiad committee", fa: "کمیته ملی المپیاد زیست‌شناسی" },
    at: { en: "Young Scholars Club", fa: "باشگاه دانش‌پژوهان جوان" },
  },
  {
    subject: "teaching",
    from: on(2009, 10),
    to: on(2020, 5),
    title: teacher,
    at: { en: "SAMPAD", fa: "سمپاد" },
    mark: { en: "Biology Olympiad", fa: "المپیاد زیست‌شناسی" },
  },
  {
    subject: "teaching",
    from: on(2013, 4),
    to: on(2018, 4),
    title: teacher,
    at: { en: "Allameh Tabatabaei", fa: "علامه طباطبایی" },
  },
  {
    subject: "teaching",
    from: on(2013, 9),
    to: on(2017, 4),
    title: director,
    at: { en: "Farzanegan 2", fa: "فرزانگان ۲" },
  },
  {
    subject: "teaching",
    from: on(2013, 9),
    to: on(2015, 8),
    title: director,
    at: { en: "Allameh Helli", fa: "علامه حلی" },
  },
  {
    subject: "teaching",
    from: on(2014, 4),
    to: on(2017, 4),
    title: teacher,
    at: { en: "Farzanegan 1", fa: "فرزانگان ۱" },
  },
  {
    subject: "teaching",
    from: on(2015, 4),
    to: on(2020, 4),
    title: { en: "Olympiad coordinator and teacher", fa: "هماهنگ‌کننده و دبیر المپیاد" },
    at: { en: "Talayiha Club", fa: "باشگاه طلایی‌ها" },
  },
  { subject: "teaching", from: on(2026, 4), title: { en: "ECG Nightclub", fa: "ECG Nightclub" } },
  {
    subject: "teaching",
    from: on(2026, 9),
    title: { en: "Live courses on AI agents", fa: "دوره‌های زندهٔ AI agent" },
  },
  { subject: "teaching", from: on(2026, 10), title: { en: "Medical films", fa: "فیلم‌های پزشکی" } },
  {
    subject: "software",
    from: on(2018, 5),
    to: on(2021, 5),
    title: { en: "Founder", fa: "بنیانگذار و مدیر" },
    at: { en: "sClass College", fa: "sClass College" },
    mark: { en: "sClass College", fa: "sClass College" },
  },
  {
    subject: "software",
    from: on(2021, 9),
    to: on(2022, 5),
    title: { en: "Co-founder and CTO", fa: "هم‌بنیانگذار و مدیر فناوری" },
    at: { en: "ZiDoctor", fa: "زی‌دکتر" },
  },
  {
    subject: "software",
    from: on(2022, 6),
    to: on(2023, 10),
    title: { en: "Data science", fa: "علم داده" },
    at: digikala,
    mark: digikala,
  },
  {
    subject: "software",
    from: on(2023, 10),
    to: on(2025, 8),
    title: { en: "Product marketing", fa: "Product Marketing" },
    at: digikala,
  },
  {
    subject: "software",
    from: on(2025, 8),
    to: on(2026, 4),
    title: { en: "Software engineer", fa: "مهندس نرم‌افزار" },
    at: digikala,
  },
  {
    subject: "software",
    from: on(2026, 4),
    title: { en: "Software engineering manager", fa: "مدیر تیم فنی و محصول" },
    at: digikala,
  },
  {
    subject: "music",
    from: on(2016, 1),
    to: on(2016, 6),
    title: { en: "Khabaret Hast?", fa: "خبرت هست؟" },
    at: { en: "Song on a poem by Saadi", fa: "روی شعر سعدی" },
    mark: { en: "Songs", fa: "آهنگ‌ها" },
  },
  {
    subject: "music",
    from: on(2017, 1),
    to: on(2017, 3),
    title: { en: "Jane Shirin", fa: "جان شیرین" },
    at: { en: "Song on a poem by Saadi", fa: "روی شعر سعدی" },
  },
  {
    subject: "music",
    from: on(2026, 10),
    title: { en: "Scores for the films", fa: "موسیقی فیلم‌ها" }, // new
  },
];

export const moments: Moment[] = [
  {
    subject: "medicine",
    on: on(2008, 8),
    title: { en: "Olympiad gold medal", fa: "مدال طلای المپیاد" },
  },
  {
    subject: "teaching",
    on: on(2010, 5),
    title: { en: "Book: Essentials of Biostatistics", fa: "کتاب مبانی آمار زیستی" },
  },
  {
    subject: "teaching",
    on: on(2013, 4),
    title: { en: "Book: Classical Genetics", fa: "کتاب ژنتیک کلاسیک" },
  },
  { subject: "medicine", on: on(2022, 5), title: { en: "Paper on LDLR variants", fa: "مقالهٔ LDLR" } }, // new
  { subject: "medicine", on: on(2023), title: { en: "Two papers", fa: "دو مقالهٔ علمی" } }, // new
  {
    subject: "teaching",
    on: on(2023, 8),
    title: { en: "Three olympiad books", fa: "سه کتاب المپیاد" }, // new
  },
];

/** The year of a moment in the reader's own calendar. The Persian year begins in March. */
export const yearOf = (time: number, locale: Locale) =>
  Math.floor(locale === "fa" ? time - 621.22 : time);
export const timeOf = (year: number, locale: Locale) => (locale === "fa" ? year + 621.22 : year);
export const digits = (value: number, locale: Locale) =>
  locale === "fa" ? value.toLocaleString("fa-IR", { useGrouping: false }) : String(value);

export interface Active {
  title: string;
  at: string[];
}

/** What he was doing at a moment, one group for each line. Roles with one title share a row. */
export function activeAt(time: number, locale: Locale, subject: Role["subject"]): Active[] {
  const rows = new Map<string, Active>();
  const add = (title: string, at?: string) => {
    const row = rows.get(title) ?? { title, at: [] };
    if (at) row.at.push(at);
    rows.set(title, row);
  };
  for (const role of roles) {
    if (role.subject === subject && role.from <= time && time < (role.to ?? Infinity)) {
      add(role.title[locale], role.at?.[locale]);
    }
  }
  for (const moment of moments) {
    if (moment.subject === subject && yearOf(moment.on, locale) === yearOf(time, locale)) {
      add(moment.title[locale]);
    }
  }
  return [...rows.values()];
}
