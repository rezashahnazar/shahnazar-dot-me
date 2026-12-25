import { course, courseIsOpen } from "@/content/course";
import { films, openCall } from "@/content/films";
import { medicalRegister, profiles, site, syncopeAi } from "@/content/profile";
import type { Entry, EntryGroup, PageContent } from "@/content/types";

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

/** The whole page as Markdown, from the same content as the HTML, so the two never drift apart. */
export function pageMarkdown(content: PageContent): string {
  const { hero, help, meta, otherLanguage } = content;
  const c = content.course;

  const sections = [
    `# ${hero.name}\n\n${hero.byline}\n\n> ${meta.description}`,
    `${help.about}`,
    `## ${plain(help.heading)}\n\n${help.items
      .map((item) => `### ${plain(item.title)}\n\n${item.body}`)
      .join("\n\n")}\n\n${help.write}: ${site.email}\n\n${help.boundary}`,
    courseIsOpen() &&
      [
        `## ${plain(c.title)}\n\n${c.status}\n\n${c.body}`,
        `${link(c.register, course.href)}. ${c.price.join(" ")}`,
        ...c.sessions.map(
          (s) => `### ${s.title}\n\n${s.date.join(" ")}. ${s.when.join(" ")}\n\n${list(s.topics)}`,
        ),
        `### ${c.included.heading}\n\n${list(c.included.items)}`,
        `### ${c.needed.heading}\n\n${list(c.needed.items)}`,
      ].join("\n\n"),
    ...[content.medicine, content.work, content.teaching, content.books, content.papers, content.talks].map(group),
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
      ...profiles.map((profile) => link(profile.label, profile.href)),
      link(otherLanguage.label, `${site.url}${otherLanguage.href}`),
    ])}`,
  ];

  return `${sections.filter(Boolean).join("\n\n")}\n`;
}

/** llms.txt: who he is, what to ask him for, and where each answer is. See llmstxt.org. */
export function siteIndex(en: PageContent, fa: PageContent): string {
  const at = (hash: string) => `${site.url}/#${hash}`;

  return `# ${en.hero.name} (${fa.hero.name})

> ${en.meta.description}

${en.help.about}

Email: ${site.email}. ${en.help.boundary}

## Pages

- [English page in Markdown](${site.url}/index.md): everything on the site
- [Persian page in Markdown](${site.url}/fa.md): همهٔ سایت به فارسی

## ${plain(en.help.heading)}

${list(en.help.items.map((item) => `${link(plain(item.title), at(item.id))}: ${item.body}`))}

## Evidence

- ${link("Medicine, software work and teaching, with dates", at("background"))}
- ${link("Cardiology specialty in the public register of the Medical Council of Iran", medicalRegister)}
- ${link(syncopeAi.name.en, syncopeAi.href)}: ${en.work.entries.find((item) => item.href === syncopeAi.href)?.note}
- ${link("Books, papers and interviews", at("publications"))}
- ${link("Medical films", at("films"))}
${courseIsOpen() ? `- ${link(`Course open for registration: ${course.title}`, at("course"))}\n` : ""}
## Profiles

${list(profiles.map((profile) => link(profile.label, profile.href)))}
`;
}

export function markdownResponse(body: string, canonical?: string) {
  return new Response(body, {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      ...(canonical && { link: `<${canonical}>; rel="canonical"` }),
    },
  });
}
