/**
 * The course now open for registration. Its section and the notice at the top of
 * the page remove themselves when the first session starts. To announce the next
 * course, replace these values and the `course` text in en.ts and fa.ts.
 */
export const course = {
  title: "Self-Improving Multi-Agent Researcher",
  href: "https://www.skyroom.online/marketplace/events/2nf594",
  startsAt: "2027-01-06T15:00:00+03:30",
  endsAt: "2027-01-14T18:00:00+03:30",
  /** For search engines, which know the rial and not the toman (10 rial). */
  priceRial: 37900000,
};

export function courseIsOpen(now: Date = new Date()): boolean {
  return now.getTime() < Date.parse(course.startsAt);
}
