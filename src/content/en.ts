import { syncope } from "./syncope";
import { editions } from "./books";
import { papers } from "./papers";
import { medicalRegister, syncopeAi } from "./profile";
import type { PageContent } from "./types";

export const en: PageContent = {
  locale: "en",
  dir: "ltr",
  htmlLang: "en",
  path: "/",
  meta: {
    title: "Reza Shahnazar, MD: cardiologist and software engineer",
    description:
      "Reza Shahnazar is a cardiologist and software engineer: personal AI consulting, AI in medicine, courses on AI agents and the ECG, and medical films.",
  },
  skipLink: "Skip to content",
  nav: { label: "Menu", close: "Close menu", help: "Work with me", background: "Background", works: "Works", contact: "Contact" },
  otherLanguage: { label: "فارسی", href: "/fa", locale: "fa" },
  hero: {
    name: "Reza Shahnazar, MD",
    byline: "Cardiologist and software engineer",
    title: "Reza [Shahnazar, MD]",
    write: "Email me",
    follow: "Instagram",
  },
  roles: {
    label: "What I do",
    items: [
      { id: "medicine", title: "I trained as a **cardiologist.**", pair: ["Tehran Heart Center", "2018 to 2022"] },
      { id: "work", title: "I lead a **software team.**", pair: ["Digikala", "2026 to now"] },
      { id: "teaching", title: "I teach, and wrote **five books.**", pair: ["Teaching", "since 2009"] },
      { id: "films", title: "I make **medical films.**", pair: ["Instagram", "@rezashahnazar"] },
    ],
  },
  help: {
    heading: "Work **with me**",
    doors: { storytelling: "Scientific animation", visit: "Bring me a problem", course: "AI research", invite: "Invite me" },
    visit: {
      id: "private-sessions",
      title: "A visit **for your work**",
      body: "Bring a problem with AI the way you would bring one to a doctor: say what is wrong, we examine it together, and you leave with a written prescription. Once, as ongoing sessions, or as one-to-one teaching.",
      subject: "AI consulting",
      page: { href: "/consult", label: "Get an appointment" },
    },
    invite: { heading: "Invite **me**", note: "For organisations, universities and the press." },
    items: [
      {
        id: "ai-in-medicine",
        projectLink: syncope.en.explore,
        title: "AI **in medicine**",
        body: "For health startups, clinics and researchers building or choosing AI tools: what the model may decide, what stays with the physician, how it fits clinical work, and how to test it. I design and build SyncopeAI, a patient assistant at Tehran Heart Center.",
        subject: "AI in medicine",
      },
      {
        id: "ai-agent-workshops",
        title: "AI agent **workshops**",
        body: "Practical training for physicians, researchers, and marketing or product teams who want to work well with AI agents. No coding needed. In Persian.",
        subject: "AI agent workshop",
      },
      {
        id: "ai-products",
        title: "AI and software **products**",
        body: "Advice for companies bringing AI into their products and daily work: product design, architecture, cost, privacy, and who approves what.",
        subject: "AI and software products",
      },
      {
        id: "medical-films",
        title: "Medical **films**",
        body: "Short films that explain a disease, a drug or a mechanism, from the story and the science to the finished animation.",
        subject: "Medical film",
      },
      {
        id: "ecg-teaching",
        title: "ECG and cardiology **teaching**",
        body: "Lectures, sessions and teaching material for medical students, interns and general physicians.",
        subject: "ECG and cardiology teaching",
      },
      {
        id: "talks",
        title: "Talks **and interviews**",
        body: "On medicine and AI, learning, and working across two professions, for conferences, podcasts and the press.",
        subject: "Talk or interview",
      },
    ],
    write: "Write to me",
    boundary: "For questions about your own health, please see your own doctor.",
  },
  background: {
    heading: "**Background**",
    about:
      "I am a cardiologist who builds software. I trained at Tehran Heart Center and I lead the technology team of the marketing department at Digikala, Iran’s largest online marketplace. I teach live courses on AI agents, have written five books, and make short medical films. I have also composed and produced songs.",
  },
  works: { heading: "**Works**" },
  films: {
    heading: "Films",
    all: "All films",
    watch: "Watch on Instagram:",
    approach:
      "Medical films where you make the call. I call this approach **Story-Designed Scientific Explanation:** a human story, accurate science, and ideas in the order that makes the mechanism clear.",
    disclaimer: "The films are for teaching. They are not advice for an individual patient.",
  },
  storytelling: {
    notice: "Animated Scientific Storytelling · Register now",
    status: "7 and 8 January 2027 · Live online in Persian",
    title: "Animated [Scientific Storytelling]",
    body: "What makes someone stay for the next frame? Bring a scientific idea or a research finding. We’ll use AI agents to turn it into a short animation, from the first question to the moment the answer comes into view.",
    register: "Register on Skyroom",
    more: "What we’ll make and how",
    topics: [
      "Find the story in a mechanism or a dataset and write an opening that makes people curious.",
      "Storyboard each scene and decide what the viewer should notice first.",
      "Direct AI agents to animate the sequence, then check the science frame by frame.",
      "Use an original score, sound effects and silence to guide attention.",
      "Review the animation together and revise the moments where viewers lose the thread.",
    ],
    audience: "Starts Thursday, 7 January at 15:00 and ends Friday, 8 January at 17:00, Tehran time. Work on a topic from your own field. No previous course, coding, design, animation or music experience is required.",
  },
  course: {
    notice: "Multi-Agent Researcher · Register now",
    status: "Registration open for a live online course, in Persian",
    title: "[Self-Improving] Multi-Agent Researcher",
    body: "Build a team of AI agents that divides a real question, searches, checks each other’s sources, and writes a report in which every claim leads to its source. Then teach it to learn from its mistakes.",
    register: "Register on Skyroom",
    more: "What happens in the two sessions",
    loopLabel:
      "The team works in a loop: search, sources, reasoning, synthesis, report, improve. The second report is better than the first.",
    sessions: [
      {
        date: ["6", "January"],
        when: ["Wednesday", "15:00 to 18:00, Tehran time"],
        title: "You build your own research agent",
        topics: [
          "Why a model can be confidently wrong",
          "Writing instructions and setting the report format",
          "Safe access to folders, the browser and connectors",
          "Checking citations and finding invalid sources",
        ],
      },
      {
        date: ["14", "January"],
        when: ["Thursday", "15:00 to 18:00, Tehran time"],
        title: "From one agent to a team that improves",
        topics: [
          "Dividing roles, and the message protocol between agents",
          "Each agent’s work reviewed by another",
          "Turning mistakes into rules or Skills for the next run",
          "A full research run: the first report against the second",
        ],
      },
    ],
    included: {
      heading: "Included",
      items: [
        ["live", "Six hours of live classes with questions and answers"],
        ["recording", "A recording of each session within 48 hours"],
        ["files", "Ready files: instructions, message protocol, mistakes log and report template"],
        ["group", "A Telegram group for questions and exercises"],
      ],
    },
    needed: {
      heading: "What you need",
      items: [
        ["words", "No coding"],
        ["laptop", "A Mac or Windows laptop and a stable connection"],
        ["account", "A Claude or ChatGPT account. The full exercises need a paid plan, bought separately."],
      ],
    },
  },
  life: {
    heading: "Four lines that **meet.**",
    leads: { medicine: "Medicine", teaching: "Teaching", software: "Software", music: "Music" },
    hint: "Slide across the years to read any of them.",
    slider: "Year",
    earlier: "Earlier",
    later: "Later",
    and: ", ",
  },
  work: {
    heading: "Work",
    entries: [
      {
        period: "2026 to now",
        title: syncopeAi.name.en,
        at: "Research project at Tehran Heart Center",
        note: "An assistant that teaches patients about vasovagal syncope and helps them record their episodes, alongside their care. I design and build it. The clinic gives patients their accounts.",
        href: "#syncopeai",
      },
      {
        period: "2026 to now",
        title: "Software Engineering Manager, Marketing Enablement",
        at: "Digikala, Iran’s largest online marketplace",
        note: "I lead the technology team of the marketing department.",
        earlier: [
          { period: "2025", title: "Software Engineer, Technology division" },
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
        proof: { label: "Medical Council of Iran, official record", href: medicalRegister },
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
        period: "2026 to now",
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
    lead: "In Persian.",
    entries: [
      {
        period: "2013 to 2020",
        title: "Classical Genetics",
        at: "Fatemi",
        note: "Five printings, more than 5,000 copies sold.",
        ...editions.genetics,
      },
      {
        period: "2010 to 2022",
        title: "Essentials of Biostatistics",
        at: "Danesh Pazhuhan Javan",
        ...editions.biostatistics,
      },
      {
        period: "2023",
        title: "Iran Biology Olympiads, first stage",
        at: "Danesh Pazhuhan Javan",
        ...editions.firstStage,
      },
      {
        period: "2023",
        title: "Iran Biology Olympiads, second stage",
        at: "Danesh Pazhuhan Javan",
        ...editions.secondStage,
      },
      {
        period: "2023",
        title: "International Biology Olympiads",
        at: "Danesh Pazhuhan Javan",
        note: "Compiled under my supervision.",
        ...editions.international,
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
        period: "October 2025",
        title: "AI and the future of medicine",
        at: "Biophilia, on YouTube",
        href: "https://www.youtube.com/watch?v=TJlKDXEH5Uo",
      },
      {
        period: "May 2025",
        title: "A cardiologist working in AI",
        at: "Biophilia, on YouTube",
        href: "https://www.youtube.com/watch?v=cRKKkU6QHB8",
      },
      {
        period: "February 2023",
        title: "Data science at Digikala",
        at: "Tabaghe 16, episode 85",
        href: "https://shows.acast.com/tabaghe16/episodes/ep-85-data-science-at-digikala",
      },
    ],
  },
  music: {
    heading: "Music",
    lead: "Music came before the films. I composed, arranged, mixed and mastered these songs, and sang two of them.",
    stages: ["Melody", "Arrangement", "Voice", "Mix", "Master"],
    listen: "Listen",
    score: {
      heading: "This orchestra plays **his ECG.**",
      body: "That background goes into the scores of my films. In this one every ECG lead has its own note and his heartbeat sets the tempo. The gold note is wrong from the start. In these thirteen seconds it goes home.",
      play: "Hear the thirteen seconds",
      stop: "Stop",
      reel: "How the score was built",
    },
  },
  end: {
    email: "For teaching, talks and collaborations",
    telegram: "Message me on Telegram",
    copy: "Copy the address",
    manual: "Select the email address above to copy it manually.",
    copied: "Copied",
  },
  missing: {
    heading: "This page doesn’t exist",
    body: "The address may have changed. Everything is on the home page.",
    back: "Go to the home page",
  },
};

