import { consult } from "@/content/consult";
import { course, courseIsOpen } from "@/content/course";
import { films, openCall, scoreReel } from "@/content/films";
import { links, medicalRegister, profiles, site, syncopeAi } from "@/content/profile";
import { digits, moments, roles, yearOf } from "@/content/life";
import { songs } from "@/content/songs";
import type { Entry, EntryGroup, PageContent, Locale } from "@/content/types";

/** A heading as plain text: no marks for heavy or gold, no closing full stop. */
export const plain = (text: string) => text.replace(/\*\*|\[|\]/g, "").replace(/\.$/, "");

const link = (text: string, href?: string) => (href ? `[${text}](${href})` : text);
const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n");

function entry({ title, at, note, period, href, proof, earlier }: Entry) {
  const facts = [at, note, period].filter(Boolean).map((fact) => fact!.replace(/\.$/, ""));
  const before = earlier?.map((role) => `\n  - ${role.title}. ${role.period}`).join("") ?? "";
  const record = proof ? `. ${link(proof.label, proof.href)}` : "";
  return `${link(title, href)}. ${facts.join(". ")}${record}${before}`;
}

function group({ heading, lead, entries, more }: EntryGroup) {
  const title = [heading, lead].filter(Boolean).join(". ").replace(/\.$/, "");
  return `## ${title}\n\n${list([...entries, ...(more?.entries ?? [])].map(entry))}`;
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

const firstSession = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "Asia/Tehran" }).format(
  new Date(course.startsAt),
);

/** The whole page as Markdown, from the same content as the HTML, so the two never drift apart. */
export function pageMarkdown(content: PageContent): string {
  const { hero, help, meta, otherLanguage } = content;
  const c = content.course;

  const sections = [
    `# ${hero.name}\n\n${hero.byline}\n\n> ${meta.description}`,
    `${help.about}`,
    `## ${plain(help.heading)}\n\n${help.items
      .map((item) => {
        const page = item.page ? `\n\n${link(item.page.label, `${site.url}${item.page.href}`)}` : "";
        return `### ${plain(item.title)}\n\n${item.body}${page}`;
      })
      .join("\n\n")}\n\n${help.write}: ${site.email}\n\n${help.boundary}`,
    courseIsOpen() &&
      [
        `## ${plain(c.title)}\n\n${c.status}\n\n${c.body}`,
        [link(c.register, course.href), c.price?.join(" ")].filter(Boolean).join(". "),
        ...c.sessions.map(
          (s) => `### ${s.title}\n\n${s.date.join(" ")}. ${s.when.join(" ")}\n\n${list(s.topics)}`,
        ),
        `### ${c.included.heading}\n\n${list(c.included.items.map(([, text]) => text))}`,
        `### ${c.needed.heading}\n\n${list(c.needed.items.map(([, text]) => text))}`,
      ].join("\n\n"),
    `## ${plain(content.life.heading)}\n\n${timeline(content)}`,
    ...[content.medicine, content.work, content.teaching, content.books, content.papers, content.talks].map(group),
    [
      `## ${content.nav.music}: ${plain(content.music.heading)}`,
      content.music.lead,
      list(
        songs.map((song) => {
          const title = content.locale === "en" ? `${song.latin} (${song.title})` : song.title;
          const facts = [song.note[content.locale].replace(/\.$/, ""), song.year?.[content.locale]];
          return `${link(title, song.href)}. ${facts.filter(Boolean).join(". ")}`;
        }),
      ),
      `### ${plain(content.music.score.heading)}`,
      `${content.music.score.body} ${link(content.music.score.reel, scoreReel)}`,
    ].join("\n\n"),
    [
      `## ${plain(content.films.heading)}`,
      content.films.approach && `${plain(content.films.approach)}.`,
      list([openCall, ...films].map((film) => `${link(plain(film.title), film.href)} ${film.line}`)),
      content.films.disclaimer,
    ]
      .filter(Boolean)
      .join("\n\n"),
    `## ${content.nav.contact}\n\n${list([
      site.email,
      link(content.end.telegram, links.telegram),
      ...(content.end.phone ? [`${content.end.phone.number}. ${content.end.phone.note}`] : []),
      ...profiles.map((profile) => link(profile.label, profile.href)),
      link(otherLanguage.label, `${site.url}${otherLanguage.href}`),
    ])}`,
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

${en.help.about}

Email: ${site.email}. Telegram: ${links.telegram}. ${en.help.boundary}

## Pages

- [English page in Markdown](${site.url}/index.md): everything on the site
- [Persian page in Markdown](${site.url}/fa.md): همهٔ سایت به فارسی
- [Consulting on AI, in Markdown](${site.url}/consult.md): one visit, ongoing sessions or one-to-one teaching, and how to get an appointment

## ${plain(en.help.heading)}

${list(en.help.items.map((item) => `${link(plain(item.title), item.page ? `${site.url}${item.page.href}` : at(item.id))}: ${item.body}`))}

## Evidence

- ${link("Medicine, software work and teaching, with dates", at("background"))}
- ${link("Cardiology specialty in the public register of the Medical Council of Iran", medicalRegister)}
- ${link(syncopeAi.name.en, syncopeAi.href)}: ${en.work.entries.find((item) => item.href === syncopeAi.href)?.note}
- ${link("Books, papers and interviews", at("publications"))}
- ${link("Songs he composed and produced", at("music"))}
- ${link("Medical films", at("films"))}
${courseIsOpen() ? `- ${link(`Course open for registration: ${course.title}`, at("course"))}, first session ${firstSession}\n` : ""}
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
