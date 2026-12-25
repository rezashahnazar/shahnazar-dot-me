/**
 * The course now open for registration. When registration ends, its section, its links and
 * the notice at the top leave the site by themselves, for people and for AI agents. To
 * announce the next course, replace these values and the `course` text in en.ts and fa.ts.
 */
export const course = {
  title: "Self-Improving Multi-Agent Researcher",
  href: "https://www.skyroom.online/marketplace/events/2nf594",
  /** Skyroom sets no earlier limit, so registration ends as the first session starts. */
  registrationEndsAt: "2027-01-06T15:00:00+03:30",
  startsAt: "2027-01-06T15:00:00+03:30",
  endsAt: "2027-01-14T18:00:00+03:30",
  /** For search engines, which know the rial and not the Tooman (10 rials). Persian page only. */
  priceRial: 37900000,
};

export function courseIsOpen(now: Date = new Date()): boolean {
  return now.getTime() < Date.parse(course.registrationEndsAt);
}
