# Progress

Chronological log of changes, grouped by date. Append-only: add new entries
at the **end** of today's section (or create a new `## YYYY-MM-DD` heading
at the bottom of the file if today's date isn't there yet). Never edit
prior entries. Format: `- <commit subject>` (cross-reference `git log` for
the exact hash).

## 2026-03-06

- Initial commit

## 2026-03-21

- Build Bannaa bilingual landing site and design system
- Restore larger header logo from preview

## 2026-03-23

- Add Google tag to root layout

## 2026-03-29

- Use logo icon as favicon

## 2026-04-19

- Redesign homepage to terminal/brutalist layout with theme toggle
- Use body font for Arabic plan-row text in pipeline terminal
- Add progress.md changelog and CLAUDE.md pre-commit instructions
- Adopt PI-Starter AGENTS conventions and switch progress.md to append-only
- Add new logo mark, DESIGN.md branding doc, and theme-aware BrandMark component
- Rewrite DESIGN.md in Stitch format and embed theme backgrounds in logo variants
- Replace logo mark with centered-block design matching deployed site, update favicon and DESIGN.md accordingly
- Add Arabic social-media profile and banner assets for TikTok, X, Facebook, Instagram, LinkedIn, and YouTube
- Rerender social assets with IBM Plex Sans Arabic via Chrome headless and bottom-align wordmark with logo
- Add dedicated Facebook page profile logo at 1080x1080
- Add dedicated YouTube channel profile logo at 1080x1080
- Swap Facebook and YouTube profile logos to icon-only (no wordmark) for circular crop legibility
- Default root redirect and html lang/dir to Arabic
- Add Arabic fallback to mono font stack so Arabic text in tags and eyebrows renders in Plex Arabic
- Explicitly switch mono-styled Arabic-bearing elements to the body font in RTL mode
- Track GA pageviews on locale navigation
- Remove PI-Starter scaffold and references
- Wrap analytics tracker in suspense
- Fix Arabic font for LANG: العربية indicator in the status bar
- Add mobile hamburger menu to collapse nav links and actions under 860px

## 2026-04-20

- Fix mobile nav overlap by raising specificity of hidden nav-right/left rules
- Add bilingual About, Privacy, and Terms pages with 10claws Inc. address and contact block
- Reframe footer copyright as "Part of 10claws.com" with a link to the parent site

## 2026-08-08

- Build bilingual Banna platform site

## 2026-08-10

- Refresh Banna site branding and mission content
- Add bilingual roadmap page
- Add brand page and live video hub
- Expand bilingual roadmap topics
- Clarify brand guide footer and Arabic company copy
- Render brand guide as HTML

## 2026-08-13

- Add brand merch examples

## 2026-08-17

- Add brand expression square examples
- Update official logo to excited square
- Use black circle-eyed official logo
- Correct shared official logo icon

## 2026-08-18

- Switch Banna official logo to Blobatar boxy system
- Fix Arabic brand page icon alignment

## 2026-09-05

- Switch Arabic typography to Baloo Bhaijaan 2
- Render Arabic wordmark with Baloo Bhaijaan 2
- Remove system status strip

## 2026-09-07

- Add agent spectrum, Markdown blog, and consultation requests
- Redesign agent spectrum with proficiency stages and character expressions

## 2026-09-08

- Compact mission layout and add consultation packages with request modal
- Consolidate blog articles into Content
- Illustrate AI interactions across Spectrum stages
- Replace community panel with WhatsApp preview and join request

## 2026-09-10

- Add animated builder landscape and software factory to homepage

## 2026-09-11

- Preserve footer side padding on mobile and desktop

## 2026-09-13

- Adopt the round black logo with continuous animation
- Add a logo playground and update Spectrum characters

## 2026-09-29

- Publish the approved Bannaa character design
- Add a small-size character favicon

- Align secondary pages and brand assets with the new identity
- Fix brand guide copy gaps and prune footer leftovers
- Remove the Blobatar archive and realign lockup downloads

## 2026-09-30

- Add the public community preview and simplify site navigation
- Tidy community drafts, dates and stage mapping
- Point the old community note at the feed preview

- Clean up retired community code and update maintenance dependencies
- no-mistakes(document): Point site structure community entry at feed preview

## 2026-10-01

- Add bilingual video job application previews
- Add a bilingual branded 404 page
- Stabilize 404 header language switch and motion toggle
- Fix language switching on unmatched routes

## 2026-10-05

- Correct Arabic fonts in the brand guide

## 2026-12-22

- Serve Bannaa UI at /ui
