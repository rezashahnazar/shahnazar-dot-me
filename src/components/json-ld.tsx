import { syncope } from "@/content/syncope";
import icon from "@/assets/syncope/icon.png";
import portrait from "@/assets/portrait.webp";
import { openCourses } from "@/content/course";
import { films, openCall } from "@/content/films";
import { links, medicalRegister, profiles, site, syncopeAi, updated } from "@/content/profile";
import { songs } from "@/content/songs";
import type { PageContent } from "@/content/types";
import { plain } from "@/lib/markdown";

/**
 * Structured data for search engines. It says only what the page also shows.
 */
export function JsonLd({ content }: { content: PageContent }) {
  const personId = `${site.url}/#person`;
  const siteId = `${site.url}/#website`;
  const pageUrl = new URL(content.path, site.url).toString();

  const person = {
    "@type": "Person",
    "@id": personId,
    name: site.name.en,
    alternateName: [site.name.fa, ...site.typedAs, site.legalName.en, site.legalName.fa],
    honorificSuffix: "MD",
    description: content.background.about,
    url: `${site.url}/`,
    email: `mailto:${site.email}`,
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
      "Artificial intelligence in medicine",
      "AI consulting",
      "AI agents",
      "Software engineering",
      "Medical education",
      "Medical films",
      "Music composition and production",
      "Genetics",
      "Biostatistics",
    ],
    hasCredential: content.medicine.entries.slice(0, 2).map((entry) => ({
      "@type": "EducationalOccupationalCredential",
      name: entry.title,
      recognizedBy: { "@type": "CollegeOrUniversity", name: "Tehran University of Medical Sciences" },
      url: entry.proof?.href,
    })),
    makesOffer: [content.help.visit, ...content.help.items].map((item) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        "@id": `${pageUrl}#${item.id}`,
        name: plain(item.title),
        description: item.body,
        url: `${pageUrl}#${item.id}`,
        provider: { "@id": personId },
      },
    })),
    contactPoint: {
      "@type": "ContactPoint",
      email: site.email,
      url: links.telegram,
      contactType: "professional inquiries",
      availableLanguage: ["English", "Persian"],
    },
    award: "Gold medal, Iran National Biology Olympiad",
    memberOf: { "@type": "Organization", name: "Medical Council of Iran", url: "https://irimc.org" },
    sameAs: [...profiles.map((profile) => profile.href), links.telegram, medicalRegister],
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
      "@id": pageUrl,
      url: pageUrl,
      name: content.meta.title,
      description: content.meta.description,
      inLanguage: content.locale,
      isPartOf: { "@id": siteId },
      dateCreated: site.since,
      dateModified: updated.home,
      primaryImageOfPage: { "@type": "ImageObject", url: new URL(portrait.src, site.url).toString() },
      mainEntity: { "@id": personId },
    },
    {
      "@type": "WebApplication",
      name: syncopeAi.name.en,
      alternateName: syncopeAi.name.fa,
      description: syncope[content.locale].introduction,
      image: new URL(icon.src, site.url).href,
      featureList: syncope[content.locale].features.map((feature) => feature.title),
      subjectOf: { "@type": "WebPageElement", url: `${pageUrl}#syncopeai` },
      applicationCategory: "HealthApplication",
      inLanguage: "fa",
      url: syncopeAi.href,
      creator: { "@id": personId },
    },
    // Interviews: others asking him, so evidence he did not write himself.
    ...content.talks.entries.map((talk) => ({
      "@type": "CreativeWork",
      genre: "Interview",
      name: talk.title,
      url: talk.href,
      inLanguage: "fa",
      publisher: { "@type": "Organization", name: talk.at },
      about: { "@id": personId },
    })),
    {
      "@type": "CreativeWorkSeries",
      "@id": `${site.url}/#films`,
      name: "Your Call",
      description: plain(content.films.approach ?? content.films.heading),
      genre: "Medical education",
      inLanguage: "en",
      creator: { "@id": personId },
      url: links.instagram,
      hasPart: [openCall, ...films].map((film) => ({
        "@type": "CreativeWork",
        learningResourceType: "Short film",
        name: plain(film.title),
        description: film.line,
        url: film.href,
        creator: { "@id": personId },
      })),
    },
    ...content.books.entries.map((book) => ({
      "@type": "Book",
      name: book.title,
      image: new URL(book.cover.image.src, site.url).href,
      inLanguage: "fa",
      author: { "@id": personId },
      publisher: { "@type": "Organization", name: book.at },
      sameAs: book.href,
    })),
    ...songs.map((song) => ({
      "@type": "MusicRecording",
      name: song.title,
      alternateName: song.latin,
      inLanguage: "fa",
      dateCreated: song.created,
      byArtist: song.singer
        ? [{ "@type": "Person", name: song.singer }, { "@id": personId }]
        : { "@id": personId },
      recordingOf: {
        "@type": "MusicComposition",
        name: song.title,
        composer: { "@id": personId },
        lyricist: { "@type": "Person", name: song.poet },
      },
      url: song.href,
    })),
    ...content.papers.entries.map((paper) => ({
      "@type": "ScholarlyArticle",
      headline: paper.title,
      genre: paper.kind.en,
      inLanguage: "en",
      datePublished: paper.period,
      author: { "@id": personId },
      isPartOf: { "@type": paper.kind.en === "Preprint" ? "WebSite" : "Periodical", name: paper.at },
      sameAs: paper.href,
    })),
  ];

  for (const course of openCourses()) {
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
      offers: {
        "@type": "Offer",
        url: course.href,
        ...(content[course.id].price && { price: course.priceRial, priceCurrency: "IRR" }),
        availability: "https://schema.org/InStock",
        validThrough: course.startsAt,
      },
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
