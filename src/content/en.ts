import { papers } from "./papers";
import type { PageContent } from "./types";

export const en: PageContent = {
  locale: "en",
  dir: "ltr",
  htmlLang: "en",
  path: "/",
  meta: {
    title: "Reza Shahnazar, MD: cardiologist, software engineer, medical films",
    description:
      "Reza Shahnazar is a cardiologist and software engineer in Tehran. He makes short medical films about the heart and the ECG in which the viewer makes the call.",
  },
  skipLink: "Skip to content",
  nav: {
    films: "Films",
    course: "Course",
    work: "Work",
    publications: "Books and papers",
    contact: "Contact",
  },
  otherLanguage: { label: "فارسی", href: "/fa", locale: "fa" },
  themeLabel: "Switch between light and dark",
  hero: {
    name: "Reza Shahnazar, MD",
    lead: "I’m a cardiologist and software engineer in Tehran. I make short medical films where you make the call.",
    follow: "Follow on Instagram",
    write: "Email me",
    courseLink: "New live course on AI agents, in Persian",
  },
  films: {
    casesHeading: "Case films",
    casesLead: "Each film opens with a question. You make the call, then the heart answers it.",
    explainersHeading: "One mechanism at a time",
    explainersLead: "Shorter films on why a trace, a number or a drug behaves the way it does.",
    all: "See every film on Instagram",
    approach:
      "I call this approach Story-Designed Scientific Explanation: a human story, accurate science, and ideas in the order that makes the mechanism clear.",
    disclaimer: "The films are for teaching. They are not advice for an individual patient.",
    watch: "Watch on Instagram:",
  },
  course: {
    heading: "Live course, taught in Persian",
    body: "You build a team of AI agents that divides a real question, searches, checks each other’s sources, and writes a report in which every claim leads to its source. Then you teach the team to record its mistakes and use them in the next run.",
    facts: [
      { label: "When", value: "Wednesday 6 and Thursday 14 January 2027, 15:00 to 18:00 Tehran time" },
      { label: "Format", value: "Six hours live online, with a recording of each session" },
      { label: "You need", value: "A Mac or Windows laptop and a Claude or ChatGPT account. The full exercises need a paid plan, which the price does not include. No coding." },
      { label: "Price", value: "3,790,000 toman" },
    ],
    register: "Register on Skyroom",
  },
  work: {
    heading: "Work",
    entries: [
      {
        period: "2026 to now",
        title: "Software Engineering Manager, Marketing Enablement",
        at: "Digikala",
        note: "I lead the technology team of the marketing department at Iran’s largest online marketplace.",
        earlier: [
          { period: "Late 2025", title: "Software Engineer, Technology division" },
          { period: "2024 to 2025", title: "Product Marketing Manager" },
          { period: "2023 to 2024", title: "Product Marketing Supervisor" },
          { period: "2023", title: "Data Science Supervisor" },
          { period: "2022 to 2023", title: "Senior Data Science Specialist" },
        ],
      },
      {
        period: "2021 to 2022",
        title: "Co-founder and CTO",
        at: "ZiDoctor",
        note: "An online medical platform.",
      },
      {
        period: "2018 to 2021",
        title: "Founder",
        at: "sClass College",
        note: "Live online Biology Olympiad classes for students anywhere in Iran.",
      },
    ],
  },
  medicine: {
    heading: "Medicine",
    entries: [
      {
        period: "2018 to 2022",
        title: "Cardiology specialty",
        at: "Tehran Heart Center, Tehran University of Medical Sciences",
      },
      {
        period: "2009 to 2016",
        title: "Doctor of Medicine",
        at: "Tehran University of Medical Sciences",
      },
      {
        period: "2008",
        title: "Gold medal, Iran National Biology Olympiad",
        at: "Young Scholars Club",
      },
    ],
  },
  teaching: {
    heading: "Teaching",
    entries: [
      {
        period: "2025 to now",
        title: "ECG Nightclub",
        note: "Online sessions on the ECG and clinical cardiology, with fellow cardiologists from Tehran Heart Center.",
      },
      {
        period: "2026",
        title: "Live courses on building AI agents",
        note: "For physicians, researchers and people who read and write for a living. In Persian.",
      },
      {
        period: "2009 to 2022",
        title: "Biology Olympiad",
        note: "Genetics, biostatistics and biochemistry for olympiad students across Iran. Member of the national committee and director of its summer course.",
      },
    ],
  },
  books: {
    heading: "Books",
    lead: "Five books, in Persian.",
    entries: [
      {
        period: "2013 to 2020",
        title: "Classical Genetics",
        at: "Fatemi",
        note: "Five printings, more than 5,000 copies sold.",
        href: "https://www.digikala.com/product/dkp-1902503/",
      },
      {
        period: "2010 to 2022",
        title: "Essentials of Biostatistics",
        at: "Danesh Pazhuhan Javan",
        href: "https://www.digikala.com/product/dkp-13792425/",
      },
      {
        period: "2023",
        title: "Iran Biology Olympiads, first stage",
        at: "Danesh Pazhuhan Javan",
        href: "https://www.digikala.com/product/dkp-10066431/",
      },
      {
        period: "2023",
        title: "Iran Biology Olympiads, second stage",
        at: "Danesh Pazhuhan Javan",
        href: "https://www.digikala.com/product/dkp-10066813/",
      },
      {
        period: "2023",
        title: "International Biology Olympiads",
        at: "Danesh Pazhuhan Javan",
        note: "Compiled under my supervision.",
        href: "https://www.digikala.com/product/dkp-10106563/",
      },
    ],
  },
  papers: { heading: "Papers", entries: papers },
  talks: {
    heading: "Conversations",
    lead: "In Persian.",
    entries: [
      {
        period: "October 2026",
        title: "From cardiology to AI at Digikala",
        at: "Radio Karnakon, with Amin Aramesh",
        href: "https://podcasts.apple.com/us/podcast/id1439014988?i=1000795882809",
      },
      {
        period: "February 2023",
        title: "Data science at Digikala",
        at: "Tabaghe 16, episode 85",
        href: "https://shows.acast.com/tabaghe16/episodes/ep-85-data-science-at-digikala",
      },
    ],
  },
  contact: {
    heading: "Contact",
    lead: "For teaching, talks and collaborations, write to",
  },
  missing: {
    heading: "This page doesn’t exist",
    body: "The address may have changed. The films and everything else are on the home page.",
    back: "Go to the home page",
  },
};

