# Client Delivery Playbook

A standalone, responsive React site built with Tailwind CSS and Vite. Its local
navigation does not depend on Google Sites or other page-hosting frameworks.

## What is implemented

- Home page with the supplied welcome text, search, all six resource summaries,
  all eight task-guide summaries, and the original feedback announcement.
- A fixed, bottom-centred charcoal navigation dock with Home, keyboard-accessible
  Playbooks and Quick guides dropdowns, Templates, and Learning & Community.
  Dropdowns open above the dock; on mobile, Menu opens a scrollable panel.
  Bottom spacing keeps the final page content clear of the dock.
- Dedicated local routes for all six hubs, their 41 chapters and all eight task guides. The
  Universal Playbook, Templates, and Learning & Community menu items link to the
  corresponding hub pages.
- Breadcrumbs and a contextual sidebar on resource pages, with rounded,
  green colour-band panels, numbered links and a Home shortcut. The current page
  has bold text, an arrow and a green edge marker. Unknown routes get a not-found page.
- Captured summaries are retained where available. Other chapter summaries are
  drafts; the Discovery chapter and its templates are existing authored content,
  not a recovered copy of the embedded Google Site. Remaining guidance is marked
  as pending.
- Search filters hub, chapter and guide titles and summaries, plus available
  chapter-body text. It does not search template contents.
- The eight "I want to..." tasks use a two-column visual gallery (one column on
  mobile), with original decorative SVG illustrations, linked captions and the
  supplied descriptions. Illustrations are not screenshots of live tools.
- A five-second, full-screen welcome prototype: an original perspective gallery,
  a person walking to green double doors carrying the official mountain mark,
  and a viewpoint move through the open doors into the welcome and Home.
  It plays on every homepage load or refresh, with Skip intro, Escape and a footer
  Replay welcome button. Direct resource links bypass it. Reduced-motion users
  go straight to the content. The scene is bundled SVG/CSS, without remote assets.

Routes use the URL hash so they work from the Vite development server and from
the single-file production build without a server-side rewrite rule. For
example, `#/playbooks/universal` and `#/guides/run-a-raid-log`. Browser
Back/Forward navigation is supported.

The site keeps Arial and its current fallbacks, Made Tech's official mountain
geometry and colour values, and the green/charcoal palette. The logo mark is
embedded locally from
[Made Tech's official SVG](https://www.madetech.com/wp-content/uploads/2024/04/Made-Tech-logo.svg).
The hero icons represent Figma, Miro, Mural, Confluence, Jira and PowerPoint;
they are visual tool references, not integrations. Their bundled SVGs are from
[Simple Icons v11](https://github.com/simple-icons/simple-icons/tree/11.0.0/icons)
([CC0](https://github.com/simple-icons/simple-icons/blob/11.0.0/LICENSE.md)).
Motion respects `prefers-reduced-motion`.

### Design references

- [ClearBank](https://clear.bank/): scale, whitespace and directional calls to action.
- [GOV.UK Service Manual](https://www.gov.uk/service-manual): direct resource descriptions.
- [US Digital Services Playbook](https://playbook.usds.gov/): numbered guidance navigation.
- [NHS digital service manual](https://service-manual.nhs.uk/): resource, update and contribution sections.

These are visual and information-architecture references only. The app does not
load assets, fonts, content or scripts from these or other external services.

## Run locally

1. Run `npm install`.
2. Run `npm run dev` and open the local Vite URL (normally `http://127.0.0.1:5173/`).
3. Run `npm test` for route and search tests.
4. Run `npm run build` to generate `dist/index.html`, a standalone single-file
   production build with inlined application code and styles.
5. Run `npm run preview` to serve the production build locally.

## Structure

The site follows the approved Master Table of Contents: six hubs, each with its
own chapters, plus eight quick guides.

- `src/content.js` holds the hubs, their chapters, the quick guides, the
  seven-phase lifecycle (Advisory, Proposal, Discovery, Alpha, Beta, Live, Exit)
  and the four capability pillars. Chapter routes are `<hub path>/<slug>`, for
  example `#/playbooks/delivery-by-phase/discovery`.
- `src/chapters/*.md` holds chapter bodies as Markdown, in the six-part format.
  `src/chapterContent.js` maps each file to its chapter id.
- `src/artefacts.js` lists runbooks, templates and worked examples, tagged by
  phase, type and capability. Phase chapters and the Templates and examples hub
  show this list with capability filters.
- `src/registerData.js` is generated from the CMS Register workbook by
  `scripts/export-register.py`: 1,034 Register entries with their exact tags,
  the phase descriptions, and what each capability does in each phase.
  `scripts/generate-part4.mjs` rebuilds the Register tables in each phase
  chapter from it. `src/register.js` holds the pillar and practice lists and
  computes Register counts.
- `src/chapters/capabilities/`, `src/chapters/delivery-by-phase/` and
  `src/chapters/learning/` hold the Capabilities and Roles chapters, GOV.UK
  service assessments and the Learning and Community reference pages.
- `src/chapters/universal/` and `src/chapters/account/` hold the hub chapters;
  their blank templates are in `templates/universal/` and `templates/account/`.
- `src/guides/` holds the eight quick guides.
- `scripts/final-pass.mjs` writes `final-pass-report.md`, the pre-launch check.
- `scripts/package-skills.mjs` builds the two Claude Skill packages in `skills/`.
- `skill-rules.md` is the rulebook for writing chapters, ready to export into
  the two Claude Skills.
- `templates/` holds blank templates, by phase, with shared ones in
  `templates/shared/`. `templates/chapter-skeleton.md` is the
  blank six-part chapter.

## Adding a chapter

1. Copy `templates/chapter-skeleton.md` to `src/chapters/<slug>.md` and write
   the chapter. Keep the six part headings.
2. Import it in `src/chapterContent.js` against the chapter id
   (`<hub id>-<slug>`, for example `phases-alpha`).
3. Save any blank templates under `templates/<slug>/`, import them in
   `src/chapterContent.js`, and add each artefact to `src/artefacts.js`.
4. Run `npm test`. Keep route paths stable so bookmarks continue to work.

Chapters without a Markdown file show their summary and a content-pending
notice. Non-legacy chapter summaries are labelled as drafts.

## Accessibility and privacy

- Native links and buttons, visible focus, Escape-to-close menus, responsive
  mobile navigation and screen-reader labels.
- Reduced-motion support disables decorative animation.
- Search is local, in-memory filtering. No queries are sent to any service.
- The app makes no runtime external font, icon, analytics or search requests.
- The optional Feedback link stays unconfigured until its internal destination
  is supplied.
