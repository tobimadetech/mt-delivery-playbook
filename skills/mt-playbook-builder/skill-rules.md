# Made Tech Delivery Playbook: skill rules

The rulebook for writing and maintaining Playbook chapters. It is the source for the rules section of `SKILL.md` in `mt-playbook-builder` and `mt-delivery-practitioner`.

Each rule is marked with where it came from:

- **Decision** means the Playbook owner set it explicitly.
- **Convention** means it was established while writing the Discovery gold standard and is open to challenge.

Last updated: 30 November 2026.

## 1. Structure and lifecycle

- **Seven-phase lifecycle (Decision).** Always use Advisory, Proposal, Discovery, Alpha, Beta, Live, Exit, in that order. Do not use "Retirement" or reduce the lifecycle to the five GDS phases.
- **Hub chapters (Decision).** Chapters under the Universal Playbook and Account and delivery management live in `src/chapters/universal/` and `src/chapters/account/`. All 19 are locked as gold standards (30 November 2026). They use the six parts, a shorter RACI of six or seven hub-specific role columns, including Account Lead, PMO, and Commercial and Legal, and one main working template each. Where the workbook has a legacy page, the chapter opens with its opening text, quotes its sections word for word under "What the legacy Playbook says", and carries its "In each phase" lines as a table in part 3. Links written as `page:` in the workbook are converted to local routes; nothing else is changed.
- **Legacy quirks kept (Decision).** Kimble stays named in Project initiation and Delivery operations. Change control keeps the legacy wording "contract change notice (CCN)"; the glossary's term is "Change control note (CCN)", and both mean the same document. Site housekeeping notes in the workbook, such as "Values are being agreed" and "Everything else: to be classified", stay excluded.
- **Capability chapters (Decision).** The seven chapters under Capabilities and Roles and GOV.UK service assessments are locked as gold standards (30 November 2026). Capability chapters use a six-column RACI: Head of practice, Practice lead on the engagement, Practitioners, Delivery Manager, Account Lead, Client counterpart.
- **Assessment timing (Decision).** Narrative refers to alpha, beta and live assessments. The legacy text's other wording stays as written.
- **Capability tabs (Convention).** Each capability chapter quotes every practice tab from the workbook word for word under the practice's name. The Capability by phase matrix is built from the same tabs. It covers the six phases from Proposal to Exit and points to the Advisory chapter, because the tabs have no Advisory line; the blank matrix template has all seven phases (Decision).
- **Reference pages (Decision).** The Learning and Community pages are approved as reference pages. Only recordings the workbook marks as published are listed (67). The FAQ keeps its note that some legacy answers describe the old Google Sheet, and Contributing to the Playbook describes how this app is edited.
- **Quick guides (Convention).** Each of the eight quick guides in `src/guides/` is a one-page checklist of no more than 90 lines. It links to its parent chapter, names the templates to copy, and adds no guidance that its parent chapter does not hold.
- **Skill packages (Convention).** `node scripts/package-skills.mjs` rebuilds `skills/mt-playbook-builder/` and `skills/mt-delivery-practitioner/` from the source. Never edit files inside `skills/` by hand.
- **Reference page details (Convention).** The Learning and Community pages (Learning paths, Recordings, Communities of practice, FAQ, Glossary and Contributing to the Playbook) are reference pages, not six-part chapters. They list what the workbook publishes, word for word. Contributing to the Playbook merges the three legacy contribution guides.
- **New Universal chapters (Decision).** Security, privacy and accessibility by design, and Capability building and handover, have no legacy page and are written for this Playbook.
- **Six hubs (Decision).** The Universal Playbook, Account and delivery management, Delivery by phase, Capabilities and Roles, Templates and examples, Learning and Community.
- **Structural homes (Decision).** Role charters live under Capabilities and Roles. GOV.UK service assessments live under Delivery by phase.
- **Six-part chapter (Decision).** Every chapter uses these part headings, word for word and in this order:
  1. `## 1. Purpose and when to use it`
  2. `## 2. Roles and responsibilities (DDaT RACI)`
  3. `## 3. Step-by-step execution and cadence`
  4. `## 4. Key artefacts and templates`
  5. `## 5. Public sector anti-patterns and common pitfalls`
  6. `## 6. Definition of Done and stage-gate readiness`
- **Self-contained modules (Decision).** A chapter must make sense on its own. Name the lifecycle position, the entry criteria and what carries forward inside the chapter. Do not rely on another chapter to explain a term or a step.
- **Start from the skeleton (Convention).** New chapters start from `templates/chapter-skeleton.md`. All seven phase chapters in `src/chapters/` are locked as gold standards (Decision, 30 November 2026). Discovery, Alpha and Beta are the ones to copy for depth and tone.

## 2. Legacy content and the CMS Register

- **The CMS Register workbook is the source of truth (Decision).** `source-google-site/playbook-cms-register.xlsx` supersedes the saved pages and copied text. Run `python3 scripts/export-register.py source-google-site/playbook-cms-register.xlsx` to rebuild `src/registerData.js` and the summary, then `node scripts/generate-part4.mjs` to rebuild the chapter tables. Never edit `src/registerData.js` or the generated tables by hand.
- **Export what the site shows (Convention).** The app holds the 1,034 Register rows with Status "Live" and a title, link, type and summary. Rows under review, archived, deprecated or incomplete are left out.
- **Legacy wording is used word for word (Decision).** Phase descriptions, Register titles and summaries, and the "In each phase" capability lines are copied exactly, including capitalisation, punctuation and American spellings. Do not paraphrase or correct them in the chapter. Raise corrections against the Register.
- **Open with the legacy description (Convention).** A phase chapter opens with the Register's phase description, word for word, straight after the status line. The same text is the chapter summary in `src/content.js`, marked `legacy: true`.
- **Never invent Register entries (Decision).** Part 4 lists only entries that exist in the Register, plus blank working templates written for the Playbook.
- **Exact tags only (Decision).** Capability and practice tags come from the Register. Do not infer a tag, and do not write "tag to confirm".
- **Mark provenance (Convention).** Every artefact carries `source: 'legacy'` (from the Register) or `source: 'playbook'` (a blank working template).
- **Sharing cautions (Decision).** The MoJ Electronic Monitoring live feed plan carries `[Internal WIP Exemplar — verify client approval before external sharing]`. The DHSC Get Adult Social Care Data example carries `[Internal case study — verify client approval before external sharing]`. Any other Register entry that names a client, is marked De-branded "No" and is not a published external page carries `[Client material, not de-branded — verify client approval before external sharing]` (Convention). The caution sits in bold straight after the title, in the chapter and the library.
- **Where the Register says "To be introduced" (Convention).** Write a short summary from the nearest Register source, such as a runbook description, and leave it unmarked so it shows as a draft summary for review. Advisory is the only phase in this position.

## 3. Capability tags and the artefact library

- **Four capability pillars (Decision).** Delivery and PMO, Technology, Strategy and Design, Managed Services. Every runbook, template and worked example carries one or more.
- **Vocabulary (Decision).** Keep the app's terms: four capability pillars, 17 practices, and the Register's page tag as `topics`. The Register's "Capability" column holds the 17 practices; its "Practice" column names a Playbook page.
- **Page tags (Decision).** The Register's page tags are unreliable. Keep them out of chapter prose and chapter tables. Keep them searchable in the library, and use them only to filter the list at the end of a hub chapter.
- **Seventeen practices (from the Register).** Every Register entry carries one or more:
  - Delivery and PMO: Delivery Management, PMO
  - Technology: Software Engineering, Cloud Engineering, Technical Architecture, Data and AI, Cyber Practice
  - Strategy and Design: Business Analysis, Business Change, Strategy, Service Design, Product Management, Interaction Design, User Research, Content Design
  - Managed Services: Support Engineering, Service Delivery and Transition
- **Artefact types (Decision, extended by the Register).** Part 4 of a phase chapter lists Runbooks, Templates and Worked examples. The Register also holds Guides, References, Policies, Recordings and Client-facing assets. These appear in the filterable library, not in the chapter tables.
- **Filtering stays (Decision).** Phase chapters and the Templates and examples hub keep capability-tag filtering alongside the narrative chapter.
- **Part 4 is concise; the list holds everything (Decision).** Part 4 of a phase chapter lists only the Register entries the chapter's own steps name, the phase's Delivery Management runbook, template and example, and any entry with a sharing caution the owner has ruled on. Every Register entry for the phase stays in the filterable list at the end of the chapter. Each row that is listed matches the Register word for word. `node scripts/generate-part4.mjs --full` lists everything, if that is ever wanted.

## 4. Part-by-part quality rules

### Part 1: Purpose and when to use it

- State the outcome as a decision the client can make, not as a document produced.
- **Timebox baselines (Decision).** Alpha is planned at eight weeks, within a six-to-twelve-week range. Discovery is planned at six weeks, within four to eight (Convention). Beta is planned at three months to private beta and six months to public beta, within a four-to-twelve-month range, one release at a time (Decision).
- **Timebox baselines awaiting review (Convention).** Advisory is planned at four weeks, within two to six. Proposal follows the client's procurement timetable, usually two to four weeks. Live has no end date and is planned in quarters, with monthly, quarterly and annual reviews. Exit is planned at eight weeks, within four to twelve, or the contract's exit period if longer.
- Include "When to use it", "When not to use it", checklist-style entry criteria, a planning timebox with a range, the standards supported and short sector notes for central government, local government, health and defence.
- Name Service Standard points by number and title. Do not cite a point without saying what the phase contributes to it.

### Part 2: Roles and responsibilities

- Discovery, Alpha, Beta and Advisory use the same nine RACI columns: Delivery Manager, Product Manager, User Researcher, Service Designer, Interaction and Content Design, Business Analyst, Tech Lead and Engineers, Data, Client Service Owner.
- Proposal, Live and Exit adapt the columns to the roles that carry accountability in that phase, such as the Bid Lead, the Account Lead, the Service Delivery Manager and Support Engineers. The first column is always Activity and the last is always the client (Convention).
- Exactly one A in every row. Use `A/R` where the accountable role also does the work. The tests enforce this.
- The client Service Owner is accountable for the scope, the DPIA and the stage-gate decision. Made Tech does not own the client's decision.
- Include "What each capability does in [phase]", word for word from the Register workbook, where the workbook has it. Advisory has none.
- Include "How the disciplines work together" and "Capability building" in every chapter. Pairing with client counterparts is not optional.
- If the Register has no entries for a capability in a phase, say so and name who covers the gap.
- **Support model ownership (Decision).** In Alpha, the Tech Lead is accountable for the outline support and operating model, and brings in Support Engineering or Service Delivery and Transition before beta is planned. In Beta, the Tech Lead is accountable for operational readiness, with Support Engineering and Service Delivery and Transition colleagues embedded in the team from beta planning onward.

### Part 3: Step-by-step execution and cadence

- Organise steps into named stages with numbered, imperative steps. Name the artefact a step uses or produces.
- Include a cadence table with these columns: Ceremony, How often, How long, Who, Purpose.
- Governance is carried by the cadence. Do not add a separate steering pack unless the contract requires one.
- Always include "Security, privacy and accessibility in the flow". These are done during the work, never as an end-of-phase check.

### Part 4: Key artefacts and templates

- Use these sub-sections, in this order: Runbooks, Templates, Worked examples, Register entries by practice, Working templates in this chapter, What to record where, Working in the open.
- Legacy tables use the columns: name, Capability and practice, description, Format.
- Every blank template named in a chapter exists as a file under `templates/`.

### Part 5: Anti-patterns

- Use a three-column table: Anti-pattern, What it looks like, What to do instead.
- Make them specific to the public sector and to the phase. Every anti-pattern needs a practical alternative.
- Always include the cases where the right answer is to stop or change direction.

### Part 6: Definition of Done

- Write the Definition of Done as grouped checklists of evidence, not activities.
- The Definition of Done in the chapter and the phase's readiness checklist template must match line for line.
- Name who decides, and give three outcomes: proceed, change direction (or continue in the phase), stop.
- Where a phase has more than one gate, name each gate and the evidence it uses. Proposal has three: bid or no-bid, submit, and award (Convention).
- Where a phase has no end, as Live does, the Definition of Done describes a healthy state, the checklist is completed every quarter, and the decision is made at an annual review (Convention).
- **Three Beta gates (Decision).** Beta keeps three gates: into private beta, into public beta, and into live.
- End with "What carries forward".

## 5. Templates and reusable assets

- **Blank templates are separate files (Decision).** Every checklist, RACI matrix, kick-off outline or log introduced by a chapter is saved unfilled under `templates/<chapter-slug>/`, so it can be lifted into a skill `assets/` folder.
- **Shared templates (Convention).** A template used by more than one phase lives in `templates/shared/` and is referenced by each phase. The RAID log is the first.
- **Naming (Convention).** Files are lower-case and hyphenated. Phase templates are prefixed with the phase: `discovery-raci.md`. Hub templates are named for the tool and sit in `templates/universal/` or `templates/account/`: `decision-log.md`, `change-control-log.md`.
- **Placeholders (Convention).** Use square brackets for anything the user fills in: `[name]`, `[date]`.

## 6. Language and formatting

- **UK English in everything we write (Decision).** Organisation, prioritise, programme, artefact, licence. Register titles and descriptions, and other legacy text, stay word for word, American spellings included, so the export stays clean. Never correct spelling inside legacy text, and never copy an American spelling into narrative.
- **Tone (Decision).** Pragmatic, direct and free of jargon. Write for a practitioner who needs to act on Monday morning.
- **Phase names (Convention).** Capitalise a phase when naming the lifecycle stage ("phase 4, Alpha"). Use lower case for the activity ("run an alpha", "the discovery report").
- **Draft summaries (Convention).** Advisory has no legacy description, so its chapter opens with the draft summary from `src/content.js` and says so in the status line.
- **Status line (Convention).** A chapter starts with a block quote status line. Use `Draft v0.x for review` while drafting and `Gold standard` once the owner has approved it. Remove the draft marker only on the owner's instruction.
- **Checklists (Convention).** Use `- [ ]` for entry criteria and Definition of Done lines.
- **Tables (Convention).** Every row has the same number of cells as the header. Keep cell text short.
- **Links (Convention).** Only absolute `https://` links or local `#/` routes. Link to GOV.UK guidance by its full address.
- **Headings (Convention).** `#` for the chapter title, `##` for the six parts, `###` within a part. Do not skip levels.

## 7. Standards every chapter reflects

- **GDS aligned (Decision).** Ground every phase in user needs, the GDS Service Standard and the Technology Code of Practice.
- **Accessibility (Decision).** WCAG 2.2 AA, inclusive research and assisted digital routes are part of the work in every phase.
- **Security and privacy by design (Decision).** NCSC principles, DPIA and proportionate governance are built into day-to-day delivery.
- **Outcome over output (Decision).** Prefer thin slices, early value and measurable service measures over fixed milestones.
- **Capability building (Decision).** Every delivery pattern includes pairing, coaching and a sustainable handover.

## 8. Red lines

- Do not present a draft, an inference or a partial list as final, confirmed or complete.
- Do not invent legacy content, client examples, links or Register entries.
- Do not add process that creates bureaucracy without reducing risk. Challenge it and offer a leaner alternative.
- Do not use real personal data in prototypes, examples or templates.
- Do not recommend carrying prototype code into production.

## 9. Final pass before publishing

- **Verify every GOV.UK link (Decision).** The GOV.UK addresses in the chapters were written without access to GOV.UK and have not been checked. Before the Playbook is published or packaged into a skill, open every `https://www.gov.uk/` link in `src/chapters/` and confirm that it loads, that it points to the intended guidance, and that the Service Standard point numbers and titles quoted beside it are still current. Fix or remove any link that fails.
- **Check Register data quality.** Review the data quality notes in `source-google-site/cleaned-md/cms-register-summary.md`, and correct the Register, not the app.
- **Confirm sharing cautions.** Check each bold caution in part 4 against client approvals, and remove a caution only when approval is recorded.
- **Confirm draft summaries.** Any chapter summary in `src/content.js` without `legacy: true` is a draft written for the rebuild and needs the owner's approval.
- **Review legacy answers that describe the old site.** Some FAQ answers and the Delivery Spine glossary entry refer to the legacy Google Sheet and to decisions still open in the redesign. Update them in the workbook.
- **Run the final pass.** `node scripts/final-pass.mjs` writes `final-pass-report.md`: routes, links, templates, drafts, UK English and the GOV.UK links still to check.
- **Run the checks.** Run `npm test` and `npm run build`, and read each chapter page in the app.
