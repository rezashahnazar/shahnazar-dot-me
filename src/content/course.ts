/** Skyroom gives no separate ticket deadlines. Close each listing when its first session starts. */
export const courses = [
  {
    id: "storytelling",
    title: "Animated Scientific Storytelling",
    href: "https://www.skyroom.online/marketplace/events/umy1cp",
    startsAt: "2027-01-07T15:00:00+03:30",
    endsAt: "2027-01-08T17:00:00+03:30",
    priceRial: 24600000,
  },
  {
    id: "course", // Keep existing links to the Multi-Agent course working.
    title: "Self-Improving Multi-Agent Researcher",
    href: "https://www.skyroom.online/marketplace/events/2nf594",
    startsAt: "2027-01-06T15:00:00+03:30",
    endsAt: "2027-01-14T18:00:00+03:30",
    priceRial: 37900000,
  },
] as const;

export type Course = (typeof courses)[number];

export function openCourses(now = new Date()) {
  return courses.filter((course) => now.getTime() < Date.parse(course.startsAt));
}
