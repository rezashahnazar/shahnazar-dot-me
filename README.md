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
pnpm start
# In another terminal, check the running server
pnpm check:site
```

## Change the content

All text and links live in `src/content`:

| File | What it holds |
| --- | --- |
| `en.ts`, `fa.ts` | The words of each page, including `help`: what people can ask for |
| `life.ts` | Every role and event with its dates: the career recording and the Markdown timeline |
| `films.ts` | The open call, the row of four films and the breakdown of the score |
| `songs.ts` | His songs, their credits and links |
| `score.ts` | The notes of thirteen seconds of a film score, copied from the score itself |
| `consult.ts` | A visit for your work (`/consult`): what brings a person in, the visit that fits, and the slip a visitor sends |
| `course.ts` | Course dates, prices (Persian page only) and registration links |
| `books.ts` | The five editions and their covers in `src/assets/books`, sourced from the linked Digikala listings |
| `papers.ts` | Original citations, publication types, research questions and thumbnail captions in both languages |
| `syncope.ts` | Bilingual SyncopeAI case study, workflow steps and account access |
| `profile.ts` | Name, email, profiles, the medical register record and SyncopeAI |

Headings use two marks: `**word**` is heavy, `[word]` is heavy and gold. Gold marks one phrase per frame.

**Add a film.** Put a 3:4 cover (720 x 960, WebP) in `src/assets/films` and a silent clip of four to five seconds (600 x 800) in `public/clips` as `name.av1.mp4` and `name.mp4`. Add the film at the top of `films` in `films.ts` and remove the oldest: the row holds four. The clip must never show the answer.

**Add a role.** Add it to `roles` in `life.ts` with its first and last month. Leave `to` out while it goes on. Then add it to the record in `en.ts` and `fa.ts`.

**Announce a course.** Update the relevant entry in `course.ts` and its matching text in `en.ts` and `fa.ts`. At each course’s `startsAt` the section, its links and the notice leave the site by themselves: `course-closer.tsx` hides them on the minute, also in an open tab, and the next hourly rebuild removes them. The Markdown pages and `llms.txt` are written for each request.

## The look

Use the [brand and interface guide](docs/design-system.md) for layout, copy, typography, accessibility and release checks.

It comes from the films: a near-black frame, Bricolage Grotesque in two weights, one gold phrase, the two dots of "Your call.", and lead II at its true proportions (10 mm/mV, 25 mm/s, 75 beats a minute).

**One heartbeat.** Every drawing reads the clock in `src/pulse/clock.ts`, so the whole page beats together at 75 a minute. It draws only what is on the screen, starts when the page has loaded, and shows each drawing finished for visitors who ask for less motion. `usePulse` ties a component to it.

**One pen, one colour for each subject.** A white dot writes every line. Medicine is green, software violet, teaching coral, music blue, films gold (`src/pulse/ink.tsx`). Context is quiet; one line is lit.

**Every drawing says something true.** They are in `src/drawings`:

| File | What it shows |
| --- | --- |
| `career.tsx` | The career as a four-lead recording. `career-wide.tsx` reads it with a mouse; `career-phone.tsx` fits one phone screen and is swiped; `career-plan.ts` holds the geometry |
| `score.tsx` | The real notes of a film score, with its sound |
| `song.tsx` | The five stages of making a song |
| `reader.tsx` | A model marks the normal beats; the odd one goes to the physician |
| `vector.tsx` | The heart's vector and its shadow on lead II, from leads I and II |
| `workshop.tsx`, `layers.tsx`, `filmstrip.tsx`, `voices.tsx` | The other services, and the interviews |
| `loops.tsx`, `icons.tsx` | The course, as a pressure-volume loop, and its signs |
| `papers.tsx` | Research illustrations. The counts come from [the cranial nerve study](https://pubmed.ncbi.nlm.nih.gov/37090887/) and [the Pars Cohort analysis](https://pubmed.ncbi.nlm.nih.gov/37252217/) |
| `covers.tsx`, `strip.tsx`, `lead-off.tsx` | The four covers, the phone menu, the missing page |

## The order of the page

Four parts, each with its own ground. **Paper is for reading, night is for what plays or opens.**

| Part | Ground | Holds |
| --- | --- | --- |
| Work with me (`#help`) | Paper | A visit, open courses, six ways to invite him |
| Background (`#background`) | Night | The career recording and the dated record |
| Works (`#works`) | Paper | SyncopeAI, films, music, books, papers, conversations, one room each |
| Contact (`#contact`) | Night | Email, Telegram, profiles |

A part sets its ground with `data-ground`, and every colour follows from it (`src/app/tokens.css`). The header takes the ground of the part under it and names that part. Four sizes of type carry the order: part, panel, heading, small.

## Speed

Parts below the first screen wait until they are near (`.later` in `home-page.tsx`, with the height each one needs). They are never wrapped in Suspense: React would send them hidden until a script runs, and most assistants' crawlers do not run scripts. `jumps.tsx` lays the whole page out before the first jump, so links always land where they should. Clips and sound load only when they are about to play.

## Search engines and AI agents

Everything below is generated from `src/content`, so it cannot drift from the page.

| Address | For |
| --- | --- |
| `/index.md`, `/fa.md` | Each page as Markdown |
| `/` and `/fa` with `Accept: text/markdown` | The same Markdown at the page's own address (`src/proxy.ts`) |
| `/llms.txt` | A short index: who he is, what to ask him for, where the evidence is |
| `/robots.txt`, `/sitemap.xml` | Open to every crawler. The sitemap's dates come from `updated` in `profile.ts`: change them with the content |
| JSON-LD in each page | Person, services, credentials, films, interviews, books, papers, songs and open courses |
| `fill_visit_slip` on `/consult` | A WebMCP tool: the assistant in a visitor's browser fills in the slip, the visitor sends it |
| `pnpm indexnow` | Tells Bing and the other IndexNow engines about a change. Run it once the change is live |

Structured data and Markdown say only what the page also shows.

**Share images.** Each page has its own `opengraph-image.jpg` (1200 x 630, under 300 KB, for WhatsApp) with its description beside it in `opengraph-image.alt.txt`. Words stay in the middle 1000 pixels and are at least 40 pixels tall, so they can be read in a chat.

## How the languages work

Each language has its own root layout, in `src/app/(en)` and `src/app/(fa)`, so `lang` and `dir` are right in the first HTML. A visitor whose browser asks for Persian first goes from `/` to `/fa`. The header links specify the language in the URL, so they also work before hydration and without cookies. The server remembers the choice in a `lang` cookie. The browser removes the query parameter once the cookie is available.

## Fonts

Bricolage Grotesque is used under the SIL Open Font License (`src/fonts/bricolage/OFL.txt`). Persian text is set in IRANYekan.

## Sound and footage

The clips and the score come from his own films. The score's reverb uses two recordings under CC BY: the hall of Spokane Woman's Club (OpenAIR library) and an EMT 140 plate (Greg Hopkins). The page credits both.
