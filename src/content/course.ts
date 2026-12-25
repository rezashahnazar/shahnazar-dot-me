/**
 * The course now open for registration. The section removes itself when the
 * first session starts; to announce the next course, replace this file's values
 * and the `course` text in en.ts and fa.ts.
 */
export const course = {
  title: "Self-Improving Multi-Agent Researcher",
  href: "https://www.skyroom.online/marketplace/events/2nf594",
  startsAt: "2027-01-06T15:00:00+03:30",
  endsAt: "2027-01-14T18:00:00+03:30",
  priceToman: 3790000,
};

export function courseIsOpen(now: Date = new Date()): boolean {
  return now.getTime() < Date.parse(course.startsAt);
}
