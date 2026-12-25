# shahnazar.me

The personal site of Reza Shahnazar, MD, cardiologist and software engineer. English at `/`, Persian at `/fa`.

Built with Next.js, React, TypeScript and Tailwind CSS. Deployed on Vercel from `main`.

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm typecheck
pnpm lint
pnpm build
```

## Change the content

All text and links live in `src/content`:

| File | What it holds |
| --- | --- |
| `en.ts`, `fa.ts` | The words of each page, including `help`: what people can ask for |
| `films.ts` | The open call and the row of four films |
| `course.ts` | The course now open: dates, price and registration link |
| `papers.ts` | Papers, shared by both languages |
| `profile.ts` | Name, email, profiles, the medical register record and SyncopeAI |

Headings use two marks: `**word**` is heavy, `[word]` is heavy and gold. Gold marks one phrase per frame.

**Add a film.** Put a 3:4 cover (720 x 960, WebP) in `src/assets/films`, add it at the top of `films` in `films.ts`, and remove the oldest: the row holds four.

**Announce a course.** Update `course.ts` and the `course` text in `en.ts` and `fa.ts`. The section and its links disappear when the first session starts; the pages rebuild hourly.

## The look

It comes from the films: a near-black frame, Bricolage Grotesque in two weights, one gold phrase, the two dots of "Your call.", and lead II at its true proportions (10 mm/mV, 25 mm/s, 75 beats a minute). The halo in the opening frame is that trace bent into a circle. The course diagram is a pressure-volume loop.

## Search engines and AI agents

Everything below is generated from `src/content`, so it cannot drift from the page.

| Address | For |
| --- | --- |
| `/index.md`, `/fa.md` | Each page as Markdown |
| `/` and `/fa` with `Accept: text/markdown` | The same Markdown at the page's own address (`src/proxy.ts`) |
| `/llms.txt` | A short index: who he is, what to ask him for, where the evidence is |
| `/robots.txt`, `/sitemap.xml` | Open to every crawler |
| JSON-LD in each page | Person, services, credentials, books, papers and the open course |

Structured data and Markdown say only what the page also shows.

## How the languages work

Each language has its own root layout, in `src/app/(en)` and `src/app/(fa)`, so `lang` and `dir` are right in the first HTML. A visitor whose browser asks for Persian first goes from `/` to `/fa`. Choosing a language in the header sets a `lang` cookie, which wins from then on.

## Fonts

Bricolage Grotesque is used under the SIL Open Font License (`src/fonts/bricolage/OFL.txt`). Persian text is set in IRANYekan.
