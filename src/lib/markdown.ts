import { syncope } from "@/content/syncope";
import { consult } from "@/content/consult";
import { openCourses } from "@/content/course";
import { films, openCall, scoreReel } from "@/content/films";
import { links, medicalRegister, profiles, site, syncopeAi } from "@/content/profile";
import { digits, moments, roles, yearOf } from "@/content/life";
import { songs } from "@/content/songs";
import type { Entry, EntryGroup, PageContent, Locale } from "@/content/types";

/** A heading as plain text: no marks for heavy or gold, no closing full stop. */
export const plain = (text: string) => text.replace(/\*\*|\[|\]/g, "").replace(/\.$/, "");

const link = (text: string, href?: string) => (href ? `[${text}](${href})` : text);
const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n");

function entry({ title, at, note, period, href, proof, earlier }: Entry, base: string) {
  const facts = [at, note, period].filter(Boolean).map((fact) => fact!.replace(/\.$/, ""));
  const before = earlier?.map((role) => `\n  - ${role.title}. ${role.period}`).join("") ?? "";
  const record = proof ? `. ${link(proof.label, proof.href)}` : "";
  return `${link(title, href?.startsWith("#") ? new URL(href, base).href : href)}. ${facts.join(". ")}${record}${before}`;
}

function entryGroup({ heading, lead, entries, more }: EntryGroup, base: string) {
  const title = [heading, lead].filter(Boolean).join(". ").replace(/\.$/, "");
  return `### ${title}\n\n${list([...entries, ...(more?.entries ?? [])].map((item) => entry(item, base)))}`;
}

/** Every role and event with its years, oldest first. */
function timeline(content: PageContent) {
  const { locale, life } = content;
  const year = (time: number) => digits(yearOf(time, locale), locale);
  const [until, now] = locale === "fa" ? ["تا", "اکنون"] : ["to", "now"];
  const rows = [
    ...roles.map(({ subject, from, to, title, at }) => {
      const years = to && year(from) === year(to) ? year(from) : `${year(from)} ${until} ${to ? year(to) : now}`;
      return { from, text: `${years}: ${[title[locale], at?.[locale]].filter(Boolean).join(life.and)} (${life.leads[subject]})` };
    }),
    ...moments.map(({ subject, on, title }) => ({
      from: on,
      text: `${year(on)}: ${title[locale]} (${life.leads[subject]})`,
    })),
  ];
  return list(rows.sort((a, b) => a.from - b.from).map((row) => row.text));
}

const date = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "Asia/Tehran" });

/** The whole page as Markdown, in the page's four parts, from the same content as the HTML. */
export function pageMarkdown(content: PageContent): string {
  const { hero, help, background, life, works, films: shown, music, end, nav, meta, otherLanguage } = content;
  const group = (item: EntryGroup) => entryGroup(item, new URL(content.path, site.url).href);
  const project = syncope[content.locale];
  const courses = openCourses();
  const course = courses.find(({ id }) => id === "course");
  const film = courses.find(({ id }) => id === "storytelling");
  const { course: c, storytelling } = content;

  const sections = [
    `# ${hero.name}\n\n${hero.byline}\n\n> ${meta.description}`,

    `## ${plain(help.heading)}`,
    `### ${plain(help.visit.title)}\n\n${help.visit.body}\n\n${link(help.visit.page.label, `${site.url}${help.visit.page.href}`)}`,
    course &&
      [
        `### ${plain(c.title)}\n\n${c.status}\n\n${c.body}`,
        [link(c.register, course.href), c.price?.join(" ")].filter(Boolean).join(". "),
        ...c.sessions.map(
          (s) => `#### ${s.title}\n\n${s.date.join(" ")}. ${s.when.join(" ")}\n\n${list(s.topics)}`,
        ),
        `#### ${c.included.heading}\n\n${list(c.included.items.map(([, text]) => text))}`,
        `#### ${c.needed.heading}\n\n${list(c.needed.items.map(([, text]) => text))}`,
      ].join("\n\n"),
    film &&
      [
        `### ${plain(storytelling.title)}\n\n${storytelling.status}\n\n${storytelling.body}`,
        [link(storytelling.register, film.href), storytelling.price?.join(" ")].filter(Boolean).join(". "),
        `#### ${storytelling.more}\n\n${list(storytelling.topics)}`,
        storytelling.audience,
      ].join("\n\n"),
    `### ${plain(help.invite.heading)}\n\n${help.invite.note} ${help.write}: ${site.email}\n\n${list(
      help.items.map((item) => `**${plain(item.title)}.** ${item.body}`),
    )}`,

    `## ${plain(background.heading)}\n\n${background.about}`,
    `### ${plain(life.heading)}\n\n${timeline(content)}`,
    ...[content.medicine, content.work, content.teaching].map(group),

    `## ${plain(works.heading)}`,
    `### ${project.name} · ${project.clinic}\n\n${project.introduction}`,
    ...project.features.map(({ title, body }) => `#### ${title}\n\n${body}`),
    project.engineering,
    `${link(project.signIn, syncopeAi.href)}. ${project.access}`,
    [
      `### ${shown.heading}`,
      shown.approach && plain(`${shown.approach} `).trim(),
      list([openCall, ...films].map((film) => `${link(plain(film.title), film.href)} ${film.line}`)),
      shown.disclaimer,
    ]
      .filter(Boolean)
      .join("\n\n"),
    [
      `### ${music.heading}`,
      music.lead,
      list(
        songs.map((song) => {
          const title = content.locale === "en" ? `${song.latin} (${song.title})` : song.title;
          const facts = [song.note[content.locale].replace(/\.$/, ""), song.year?.[content.locale]];
          return `${link(title, song.href)}. ${facts.filter(Boolean).join(". ")}`;
        }),
      ),
      `#### ${plain(music.score.heading)}`,
      `${music.score.body} ${link(music.score.reel, scoreReel)}`,
    ].join("\n\n"),
    group(content.books),
    group({
      ...content.papers,
      entries: content.papers.entries.map((paper) => ({ ...paper, note: paper.kind[content.locale] })),
    }),
    group(content.talks),

    `## ${nav.contact}\n\n${list([
      site.email,
      link(end.telegram, links.telegram),
      ...(end.phone ? [`${end.phone.number}. ${end.phone.note}`] : []),
      ...profiles.map((profile) => link(profile.label, profile.href)),
      link(otherLanguage.label, `${site.url}${otherLanguage.href}`),
    ])}`,
    help.boundary,
  ];

  return `${sections.filter(Boolean).join("\n\n")}\n`;
}

/** The visits as Markdown, so an agent can tell a person whether it fits and how to ask. */
export function consultMarkdown(locale: Locale): string {
  const { meta, heading, lead, which, whichNote, situations, prescription, ways, steps, slip, begin } = consult[locale];

  return `# ${plain(heading)}

> ${meta.description}

${lead}

## ${plain(which)}

${whichNote}

${situations.map((one) => `### ${one.say}\n\n**${one.fit}.** ${one.how}\n\n${prescription}: ${one.leave}`).join("\n\n")}

## ${plain(ways.heading)}

${list(ways.items.map((way) => `**${way.title}.** ${way.body}`))}

## ${plain(steps.heading)}

${steps.items.map(([title, body], i) => `${i + 1}. **${title}:** ${body}`).join("\n")}

## ${link(begin, `${site.url}${consult[locale].path}`)}

${slip.free}

${list([links.telegram, site.email])}
`;
}

/** llms.txt: who he is, what to ask him for, and where each answer is. See llmstxt.org. */
export function siteIndex(en: PageContent, fa: PageContent): string {
  const at = (hash: string) => `${site.url}/#${hash}`;

  return `# ${en.hero.name} (${fa.hero.name})

> ${en.meta.description}

${en.background.about}

Email: ${site.email}. Telegram: ${links.telegram}. ${en.help.boundary}

## Pages

- [English page in Markdown](${site.url}/index.md): everything on the site
- [Persian page in Markdown](${site.url}/fa.md): همهٔ سایت به فارسی
- [Consulting on AI, in Markdown](${site.url}/consult.md): one visit, ongoing sessions or one-to-one teaching, and how to get an appointment
- [مشاورهٔ هوش مصنوعی به فارسی](${site.url}/fa/consult.md)

## ${plain(en.help.heading)}

- ${link(plain(en.help.visit.title), `${site.url}${en.help.visit.page.href}`)}: ${en.help.visit.body}
${list(en.help.items.map((item) => `${link(plain(item.title), at(item.id))}: ${item.body}`))}

## Evidence

- ${link("Medicine, software work and teaching, with dates", at("background"))}
- ${link("Cardiology specialty in the public register of the Medical Council of Iran", medicalRegister)}
- ${link(syncopeAi.name.en, at("syncopeai"))}: ${syncope.en.introduction}
- ${link("Books", at("publications"))}
- ${link("Papers", at("papers"))}
- ${link("Interviews and conversations", at("conversations"))}
- ${link("Songs he composed and produced", at("music"))}
- ${link("Medical films", at("films"))}
${openCourses().map((course) => `- ${link(`Course open for registration: ${course.title}`, at(course.id))}, starts ${date.format(new Date(course.startsAt))}\n`).join("")}
## Profiles

${list(profiles.map((profile) => link(profile.label, profile.href)))}
`;
}

export function markdownResponse(body: string, canonical?: string) {
  return new Response(body, {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      "cache-control": "public, max-age=0, must-revalidate",
      ...(canonical && { link: `<${canonical}>; rel="canonical"` }),
    },
  });
}
