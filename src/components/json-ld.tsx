import portrait from "@/assets/portrait.webp";
import { course, courseIsOpen } from "@/content/course";
import { profiles, site } from "@/content/profile";
import type { PageContent } from "@/content/types";

export function JsonLd({ content }: { content: PageContent }) {
  const personId = `${site.url}/#person`;
  const siteId = `${site.url}/#website`;

  const person = {
    "@type": "Person",
    "@id": personId,
    name: site.name.en,
    alternateName: [site.name.fa, site.legalName.en, site.legalName.fa],
    honorificSuffix: "MD",
    url: site.url,
    image: new URL(portrait.src, site.url).toString(),
    birthDate: site.birthDate,
    jobTitle: ["Cardiologist", "Software Engineering Manager"],
    worksFor: { "@type": "Organization", name: "Digikala", url: "https://www.digikala.com" },
    address: { "@type": "PostalAddress", addressLocality: "Tehran", addressCountry: "IR" },
    knowsLanguage: ["fa", "en"],
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Tehran University of Medical Sciences",
        url: "https://tums.ac.ir",
      },
      { "@type": "Hospital", name: "Tehran Heart Center" },
    ],
    knowsAbout: [
      "Cardiology",
      "Electrocardiography",
      "Medical education",
      "Software engineering",
      "Artificial intelligence",
    ],
    award: "Gold medal, Iran National Biology Olympiad",
    sameAs: profiles.map((profile) => profile.href),
  };

  const graph: object[] = [
    person,
    {
      "@type": "WebSite",
      "@id": siteId,
      name: site.name.en,
      alternateName: site.name.fa,
      url: site.url,
      inLanguage: ["en", "fa"],
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      url: new URL(content.path, site.url).toString(),
      name: content.meta.title,
      inLanguage: content.locale,
      isPartOf: { "@id": siteId },
      mainEntity: { "@id": personId },
    },
  ];

  if (courseIsOpen()) {
    graph.push({
      "@type": "EducationEvent",
      name: course.title,
      startDate: course.startsAt,
      endDate: course.endsAt,
      inLanguage: "fa",
      eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      location: { "@type": "VirtualLocation", url: course.href },
      organizer: { "@id": personId },
      performer: { "@id": personId },
    });
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(
          /</g,
          "\\u003c",
        ),
      }}
    />
  );
}
