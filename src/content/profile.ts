/** Facts and links shared by every language. Text lives in en.ts and fa.ts. */
export const site = {
  url: "https://www.shahnazar.me",
  name: { en: "Reza Shahnazar", fa: "رضا شاه‌نظر" },
  legalName: { en: "Reza Shahnazar Nezhad Khalesi", fa: "رضا شاه نظر نژاد خالصی" },
  birthDate: "1991-10-30",
  email: "reza.shahnazar@gmail.com",
} as const;

export const links = {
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
