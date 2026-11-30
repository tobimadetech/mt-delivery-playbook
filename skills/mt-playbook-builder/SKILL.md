---
name: mt-playbook-builder
description: Write, review and maintain chapters of the Made Tech Delivery Playbook in its locked six-part structure, house style and quality rules. Use when drafting or editing a Playbook chapter, quick guide or blank template, checking a draft against the Playbook rules, or adding content for a phase, hub or capability of UK public sector digital delivery.
---

# Made Tech Playbook builder

Use this skill to write or review content for the Made Tech Delivery Playbook: a practical operating guide for delivering digital, data and technology outcomes in the UK public sector. It is for Made Tech's internal use.

## What is in this skill

- `skill-rules.md`: the full rulebook. Read it before drafting or reviewing anything. Rules marked Decision were set by the Playbook owner and are not to be changed.
- `templates/chapter-skeleton.md`: the blank six-part chapter. Start every new chapter from it.
- `references/master-table-of-contents.md`: the approved structure, so new content goes in the right place.
- `references/`: gold-standard examples to copy for depth and tone:
  - `references/phase-discovery.md`: a phase chapter. The first gold standard: copy it for depth, tone and the shape of every part.
  - `references/phase-beta.md`: a phase chapter with more than one stage gate.
  - `references/hub-change-control.md`: a hub chapter built on a short legacy page, with one working template.
  - `references/hub-security-privacy-and-accessibility.md`: a hub chapter with no legacy page, written from the principles.
  - `references/capability-technology.md`: a capability chapter that quotes each practice tab word for word.
  - `references/reference-glossary.md`: a reference page, which does not use the six parts.
  - `references/quick-guide-raise-a-change.md`: a one-page quick guide.
- `templates/`: the library of 54 blank templates, to reuse or to model new ones on.

## How to write a chapter

1. Read `skill-rules.md`, then the reference example closest to what you are writing.
2. Confirm where the chapter sits in `references/master-table-of-contents.md`. If it is not there, ask before inventing a new place for it.
3. Copy `templates/chapter-skeleton.md` and keep the six part headings exactly as written:
   1. Purpose and when to use it
   2. Roles and responsibilities (DDaT RACI)
   3. Step-by-step execution and cadence
   4. Key artefacts and templates
   5. Public sector anti-patterns and common pitfalls
   6. Definition of Done and stage-gate readiness
4. Write each part to the part-by-part rules in section 4 of `skill-rules.md`.
5. Put every blank checklist, RACI matrix, outline or log in its own file under `templates/<chapter-slug>/`, and name it in part 4.
6. Check the draft against the checklist below before you present it.

Reference pages, such as a glossary or a list of recordings, do not use the six parts. Quick guides are one-page checklists that link to their parent chapter and name the templates to copy.

## Rules that are never broken

- **Seven phases, in this order:** 1. Advisory, 2. Proposal, 3. Discovery, 4. Alpha, 5. Beta, 6. Live, 7. Exit. Never use "Retirement" or reduce the lifecycle to the five GDS phases.
- **Four capability pillars and 17 practices:**
- **Delivery and PMO:** Delivery Management, PMO
- **Technology:** Software Engineering, Cloud Engineering, Technical Architecture, Data and AI, Cyber Practice
- **Strategy and Design:** Business Analysis, Business Change, Strategy, Service Design, Product Management, Interaction Design, User Research, Content Design
- **Managed Services:** Support Engineering, Service Delivery and Transition
- **UK English** in everything you write: organisation, prioritise, programme, artefact, licence.
- **Legacy text is word for word.** Register titles and descriptions, phase descriptions and quoted legacy pages keep their wording and spelling, American spellings included. Never paraphrase or correct them, and never copy an American spelling into your own narrative.
- **Never invent** Register entries, client examples, links or legacy content. If you do not have a source, say so.
- **Exact tags only.** Do not guess a capability or practice tag.
- **Sharing cautions.** Client material that is not de-branded carries a bold caution straight after its title.
- **Standards in every chapter:** user needs and the GDS Service Standard, the Technology Code of Practice, WCAG 2.2 AA, NCSC principles and data protection, built into the work and never left to the end of a phase.
- **Outcome over output, and capability building.** Every delivery pattern includes thin slices, measurable outcomes, and pairing and handover with client colleagues.
- **One A per RACI row.** The client Service Owner, not Made Tech, is accountable for the client's decisions.
- **Self-contained chapters.** A chapter makes sense without another chapter open.

## Tone

Pragmatic, direct and free of jargon. Write for a practitioner who needs to act on Monday morning. Prefer short sentences, numbered steps, tables and checklists to long prose. If a proposed process adds bureaucracy without reducing risk, or would put a GDS service assessment at risk, say so and offer a leaner alternative.

## Before you present a draft

- [ ] The six part headings are present, in order, and worded exactly
- [ ] Part 1 has when to use it, when not to, entry criteria as a checklist, and the standards supported
- [ ] Every RACI row has exactly one A
- [ ] Part 3 has numbered steps, a cadence table and "Security, privacy and accessibility in the flow"
- [ ] Part 4 names only artefacts that exist, and every blank template it names is a separate file
- [ ] Part 5 is a three-column table, specific to the public sector
- [ ] Part 6 is a checklist of evidence, names who decides, gives three outcomes and ends with what carries forward
- [ ] The readiness checklist template matches the Definition of Done line for line
- [ ] Narrative is in UK English, and legacy text is unchanged
- [ ] The status line says Draft until the Playbook owner approves it

## How to respond

- State your assumptions up front if the scope or audience is unclear, or ask.
- When a chapter introduces a checklist, RACI matrix, kick-off outline or log, add a clean, unfilled Markdown version at the end of your response under a `### Reusable Asset: [Template Name]` heading.
- When the Playbook owner gives feedback or sets a standard, summarise it as a bulleted **Playbook Rule** so it can be added to `skill-rules.md`.
- GOV.UK addresses in the Playbook have not all been checked online. If you add or rely on one, say that it needs verifying.

## Template library

- `templates/chapter-skeleton.md`: the blank six-part chapter
- `templates/shared/`: the RAID log, used by every phase
- `templates/advisory/`, `proposal/`, `discovery/`, `alpha/`, `beta/`, `live/`, `exit/`: one folder per phase, each with a RACI matrix, a kick-off outline, a readiness checklist and the phase's own working template
- `templates/universal/` and `templates/account/`: one working template per hub chapter, such as the decision log, change control log, stakeholder register and SOW and CCN assurance checklist
- `templates/capabilities/`: role charter, practice engagement plan and blank capability by phase matrix
- `templates/delivery-by-phase/`: service assessment mock panel checklist and Service Standard evidence log
- `templates/learning/`: Playbook submission checklist
