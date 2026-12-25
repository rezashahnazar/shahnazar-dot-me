# shahnazar.me

The personal site of Reza Shahnazar, MD: cardiologist, software engineer, and maker of short medical films. English at `/`, Persian at `/fa`.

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
| `en.ts`, `fa.ts` | The words of each page |
| `films.ts` | The two rows of films: title, line, link and cover |
| `course.ts` | The course now open: dates, price and registration link |
| `papers.ts` | Papers, shared by both languages |
| `profile.ts` | Name, email and profile links |

**Add a film.** Put a 3:4 cover (720 x 960, WebP) in `src/assets/films`, then add an entry at the top of `caseFilms` or `explainers` in `films.ts`. The desktop layout shows five covers in a row, so move the oldest one out.

**Announce a course.** Update `course.ts` and the `course` text in `en.ts` and `fa.ts`. The section and its links disappear on their own when the first session starts; the pages rebuild hourly.

`public/llms.txt` repeats the main facts as plain text for language models. Update it when a role, film or book changes.

## How the languages work

Each language has its own root layout, in `src/app/(en)` and `src/app/(fa)`, so `lang` and `dir` are right in the first HTML. `src/proxy.ts` sends a visitor whose browser asks for Persian first from `/` to `/fa`. Choosing a language in the header sets a `lang` cookie, which wins from then on.

## Fonts

Bricolage Grotesque is used under the SIL Open Font License (`src/fonts/bricolage/OFL.txt`). Persian text is set in IRANYekan.
