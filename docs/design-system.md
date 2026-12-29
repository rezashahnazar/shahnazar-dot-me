# Reza Shahnazar · Brand and interface guide

The site introduces a cardiologist who builds software and teaches through film. Let people see how Reza thinks. A visitor evaluating an AI project should be able to find the decision Reza made, why it mattered and what a person using it can do.

## Editorial direction

| Visitor | Lead with | Make the next step clear |
| --- | --- | --- |
| Clinical or technical collaborator | One constraint and a working example, such as patient confirmation before saving an episode | Explore the project, then contact Reza |
| Learner | What the learner will make, the language and the time commitment | Open the syllabus and register on Skyroom while registration is open |
| Reader or editor | A research question, original citation or identifiable cover | Open the publication or edition |
| Client | A situation they recognize from their own work | Choose a consultation and prepare a message |

Use first person for personal decisions. Name collaborators and institutions precisely. Prefer “I made confirmation a separate step” to a claim that a product is safe. Keep clinic access clearly labelled. Publish only public artwork and descriptions. Never use patient records to illustrate features.

Write Persian as a native version of the idea. Keep product names, dates, links and attribution consistent across languages. Localize action labels, errors and accessible names. Keep headings short enough to read as a film title. Use one emphasized phrase per title, marked with square brackets in Rich. Double asterisks add weight without changing color.

## Identity

The dots in [brand.tsx](../src/components/brand.tsx) echo the end of the films. Two dots leave the invitation open. The third lands when the visitor responds. Preserve the relative heights, equal surrounding space and clear silhouette at header size. Keep the portrait, ECG halo and name together. The face must stay clear when the byline or course list wraps.

Night frames a person, a working example or something that plays. Paper gives room for sustained reading. A dark project or course panel can sit inside a paper section. Avoid stacking decorative frames. Use a rule and space to separate ordinary entries.

### Color roles

The source of truth is [tokens.css](../src/app/tokens.css). Set `data-ground` on a section. Descendants inherit the appropriate palette, including form controls.

| Role | Night | Paper |
| --- | --- | --- |
| Surface, --night | #07080B | #F5F3EE |
| Heading, --ink | #F5F3EE | #0C0D11 |
| Reading, --body | #BDBAC3 | #46444C |
| Metadata, --quiet | #8F8C98 | #696671 |
| Links and focus, --gold | #FFC857 | #8A5B00 |
| Primary fill, --key | #FFC857 | #FFC857 |

Use dark lettering on the yellow fill. Use underlines as a second cue for action links. Reserve low contrast hairlines for decoration. Require 4.5 to 1 for ordinary text and 3 to 1 for large type and essential control outlines. On paper, use --error with a written message for invalid fields.

In drawings, medicine uses green, software violet, teaching coral, films gold and music blue. Pair color with labels or geometry. Use the [drawing palette](../src/pulse/ink.tsx) so the same subject reads consistently across the timeline and illustrations.

### Type and direction

[Global styles](../src/app/globals.css) own the fluid type scale. Bricolage Grotesque carries Latin text. IRANYekan carries Persian. Let the page set the script and direction. Use logical spacing and alignment. Never track or condense Persian letters.

| Class | Role | Size in rem |
| --- | --- | --- |
| type-title-card | Opening name or consultation title | 2.875 to 5.75 |
| type-part | Major home section | 3.25 to 8 |
| type-title | Consultation section or recovery title | 2 to 3.5 |
| type-panel | Featured work or course | 1.875 to 3 |
| type-heading | Room or group | 1.5 to 1.875 |
| type-lead | Short introduction | 1.1875 to 1.4375 in English, 1.0625 to 1.25 in Persian |
| Body | Reading | 1.0625 at 1.5 line height in English, 1 at 1.85 in Persian |
| type-small | Evidence, credit or date | 0.9375 in English, 0.875 in Persian |

Give standalone English titles and citations their own left-aligned `lang="en" dir="ltr"` block. Use [textDirection](../src/lib/direction.ts) for variable content and bdi for an isolated name inside a sentence. Preserve the direction of phone numbers, email and time axes. Mirror layout around original artwork without flipping anatomy, text or covers.

## Composition and interaction

- Use .page for a centered 78rem canvas. Gutters are 20px, rising to 32px at 640px. Use multiples of 4px for local spacing. --section separates chapters by 96 to 144px. --inset gives featured panels 24 to 40px of breathing room. Standard panel radius is 14px.
- Use [Part, Index and Room](../src/components/part.tsx) for portfolio groups. Keep index labels intact and balance rows. At 1024px the room label becomes a sticky 15rem column with a 4rem gap. Give paragraphs a comfortable measure up to 42rem. Keep reading order meaningful on one column.
- Give each decision one main action with .button.button-gold. Allow labels to wrap. Minimum height is 48px, or 56px for prominent registration and intake actions. Use .link for secondary actions and .course-link for the dated home shortcuts. Give standalone targets at least 44px. Keep navigation neutral until hover or selection.
- Provide a visible keyboard focus ring, a skip link before navigation and an unambiguous current section. Preserve meaningful URL fragments on language changes. Make the destination usable without hover.
- Use [Disclosure](../src/components/disclosure.tsx) for syllabi and project questions. Native summary supports keyboard and touch. Show plus when closed and minus when open. Keep a project's first example open. Provide three short process labels and a paragraph describing the decision in prose.
- Use real edition covers, consistent baselines and visible bibliographic details. For papers, use an illustration tied to the study, a reader's question and a complete citation. Label counts and avoid implying a thumbnail is a published figure.
- In consultations, keep labels visible, preserve entered text, focus the missing field and describe the correction. Expose a manual copy path when the clipboard fails. Always leave visitors in control of sending a message.
- On missing pages retain the name, mark, local language and a direct route home.

### Motion

Draw on [one clock](../src/pulse/clock.ts), 800ms per beat. Give each drawing a useful resting frame. Respect reduced motion, pause offscreen footage and use MotionControl for manual pause within the current page. Ambient video stays muted. User-controlled sound has its own controls. Use --feedback for short color changes. Keep all meaning available with motion stopped.

## Review record and release checklist

The source references below locate changes from the design review.

| Location | Finding and resolution |
| --- | --- |
| src/app/globals.css:176 | Course shortcuts blended with copy. Action links now share surface-aware gold and underline behavior. |
| src/app/globals.css:204 | Syllabi and project questions now share a summary row and expanded state. |
| src/app/globals.css:289 | The title overlapped the face on short phones. The portrait now reserves room above the text. |
| src/components/consult/intake.tsx:171 | The required answer now references its inline error. |
| src/components/motion-control.tsx:11 | Continuous movement now has a visitor-controlled pause. |

Before releasing a new section, check both languages at 320, 390, 768, 1024 and 1440px and at enlarged text sizes. Inspect light and dark transitions, the shortest phone, long labels and direct links. Tab through the menu, language switch, disclosures, media and consultation. Exercise missing input and blocked clipboard without sending anything. Check reduced motion, keyboard focus, the printed reading order and the localized 404. Use automated accessibility scans alongside manual inspection.

Run `pnpm lint`, `pnpm typecheck`, `pnpm build` and `pnpm check:site` against a running build. Check visible text, Markdown and structured data together. After publication verify the production alias, deployed commit and the same public links.
