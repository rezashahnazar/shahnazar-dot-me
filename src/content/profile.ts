/** Facts and links shared by every language. Text lives in en.ts and fa.ts. */
export const site = {
  url: "https://www.shahnazar.me",
  name: { en: "Reza Shahnazar", fa: "رضا شاه‌نظر" },
  /** How people type the name when they search: with a space, joined, and with "Doctor". */
  typedAs: ["رضا شاه نظر", "رضا شاهنظر", "دکتر رضا شاه نظر"],
  legalName: { en: "Reza Shahnazar Nezhad Khalesi", fa: "رضا شاه نظر نژاد خالصی" },
  birthDate: "1991-10-30",
  /** The first version of this site. */
  since: "2025-01-22T18:53:25+03:30",
  email: "reza.shahnazar@gmail.com",
} as const;

/**
 * When each page's content last changed, for search engines. Change it with the content,
 * never with a deployment: a date that is always today tells them nothing. Google asks for
 * the time and the time zone too.
 */
export const updated = { home: "2026-12-26T20:28:00+03:30", consult: "2026-12-29T15:04:56+03:30" } as const;

export const links = {
  telegram: "https://t.me/rezashahnazar",
  instagram: "https://www.instagram.com/rezashahnazar/",
  youtube: "https://www.youtube.com/channel/UCxxOP0KMS9Q-HcNX1hJxoOQ",
  linkedin: "https://www.linkedin.com/in/reza-shahnazar/",
  x: "https://x.com/rezashahnazar",
  threads: "https://www.threads.com/@rezashahnazar",
  github: "https://github.com/rezashahnazar",
  scholar: "https://scholar.google.com/citations?user=Q6jSlrYAAAAJ",
  orcid: "https://orcid.org/0000-0002-3181-8839",
  medium: "https://medium.com/@reza.shahnazar",
} as const;

/** The syncope clinic's patient assistant. */
export const syncopeAi = {
  name: { en: "SyncopeAI", fa: "سنکوپ‌یار" },
  href: "https://syncopeai.shahnazar.me/",
};

/** His record in the public register of the Medical Council of Iran: name and specialty. */
export const medicalRegister =
  "https://membersearch.irimc.org/member/profile?id=5bcb5a07-8341-4f17-8566-4f7f35738c23";

/** Shown in the footer, in this order. */
export const profiles: { label: string; href: string }[] = [
  { label: "Instagram", href: links.instagram },
  { label: "YouTube", href: links.youtube },
  { label: "LinkedIn", href: links.linkedin },
  { label: "X", href: links.x },
  { label: "Threads", href: links.threads },
  { label: "GitHub", href: links.github },
  { label: "Google Scholar", href: links.scholar },
  { label: "ORCID", href: links.orcid },
  { label: "Medium", href: links.medium },
];
