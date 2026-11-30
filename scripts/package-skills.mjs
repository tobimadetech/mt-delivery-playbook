// Builds the two Claude Skill packages in skills/ from the Playbook source.
// Usage (from the project root): node scripts/package-skills.mjs
// Re-run it after any change to a chapter, a template or skill-rules.md, then zip each folder.
// It overwrites files but does not delete them: if you remove a chapter or template, delete skills/ first.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { hubs, tasks, phases, capabilities } from '../src/content.js';
import { practices } from '../src/register.js';

const root = new URL('../', import.meta.url);
const at = path => new URL(path, root);
const read = path => readFileSync(at(path), 'utf8');

// Copies by reading and writing, so it works on folders where permissions cannot be copied.
function copy(from, to) {
  mkdirSync(at(to.includes('/') ? to.slice(0, to.lastIndexOf('/')) : '.'), { recursive: true });
  writeFileSync(at(to), readFileSync(at(from)));
}
function copyDir(from, to) {
  for (const name of readdirSync(at(from), { recursive: true })) if (name.endsWith('.md')) copy(`${from}/${name}`, `${to}/${name}`);
}

// Where each chapter's Markdown lives in src/chapters.
const folder = { universal: 'universal', account: 'account', capabilities: 'capabilities', learning: 'learning' };
function sourceOf(hub, chapter) {
  if (hub.id === 'phases') return chapter.phase ? `${chapter.slug}.md` : `delivery-by-phase/${chapter.slug}.md`;
  return folder[hub.id] ? `${folder[hub.id]}/${chapter.slug}.md` : null;
}
const firstSentence = text => `${text.split(/(?<=[.!?])\s/)[0].replace(/\|/g, '/')}`;

function fresh(name) {
  mkdirSync(at(`skills/${name}`), { recursive: true });
  copy('skill-rules.md', `skills/${name}/skill-rules.md`);
  copyDir('templates', `skills/${name}/templates`);
}

const lifecycle = phases.map((phase, index) => `${index + 1}. ${phase}`).join(', ');
const practiceList = capabilities.map(pillar => `- **${pillar}:** ${practices[pillar].join(', ')}`).join('\n');
const templateFolders = `- \`templates/chapter-skeleton.md\`: the blank six-part chapter
- \`templates/shared/\`: the RAID log, used by every phase
- \`templates/advisory/\`, \`proposal/\`, \`discovery/\`, \`alpha/\`, \`beta/\`, \`live/\`, \`exit/\`: one folder per phase, each with a RACI matrix, a kick-off outline, a readiness checklist and the phase's own working template
- \`templates/universal/\` and \`templates/account/\`: one working template per hub chapter, such as the decision log, change control log, stakeholder register and SOW and CCN assurance checklist
- \`templates/capabilities/\`: role charter, practice engagement plan and blank capability by phase matrix
- \`templates/delivery-by-phase/\`: service assessment mock panel checklist and Service Standard evidence log
- \`templates/learning/\`: Playbook submission checklist`;

// ---------- mt-playbook-builder ----------
fresh('mt-playbook-builder');
const examples = [
  ['discovery.md', 'phase-discovery.md', 'A phase chapter. The first gold standard: copy it for depth, tone and the shape of every part.'],
  ['beta.md', 'phase-beta.md', 'A phase chapter with more than one stage gate.'],
  ['account/change-control.md', 'hub-change-control.md', 'A hub chapter built on a short legacy page, with one working template.'],
  ['universal/security-privacy-and-accessibility.md', 'hub-security-privacy-and-accessibility.md', 'A hub chapter with no legacy page, written from the principles.'],
  ['capabilities/technology.md', 'capability-technology.md', 'A capability chapter that quotes each practice tab word for word.'],
  ['learning/glossary.md', 'reference-glossary.md', 'A reference page, which does not use the six parts.'],
];
mkdirSync(at('skills/mt-playbook-builder/references'), { recursive: true });
for (const [source, target] of examples) copy(`src/chapters/${source}`, `skills/mt-playbook-builder/references/${target}`);
copy('src/guides/change.md', 'skills/mt-playbook-builder/references/quick-guide-raise-a-change.md');

const structure = ['# Master Table of Contents', '', 'The approved structure of the Made Tech Delivery Playbook. Six hubs, their chapters, and eight quick guides.', ''];
hubs.forEach((hub, index) => {
  structure.push(`## ${index + 1}. ${hub.title}`, '', hub.description, '');
  if (hub.children.length) structure.push('| Chapter | Kind | Summary |', '|---|---|---|', ...hub.children.map(chapter => `| ${chapter.title} | ${chapter.phase ? `Phase ${phases.indexOf(chapter.phase) + 1} of 7` : hub.id === 'learning' ? 'Reference page' : hub.id === 'templates' ? 'Library view' : 'Six-part chapter'} | ${firstSentence(chapter.description)} |`), '');
});
structure.push('## Quick guides', '', '| Guide | Parent chapter route |', '|---|---|', ...tasks.map(task => `| ${task.title} | \`${task.related}\` |`), '');
writeFileSync(at('skills/mt-playbook-builder/references/master-table-of-contents.md'), structure.join('\n'));

writeFileSync(at('skills/mt-playbook-builder/SKILL.md'), `---
name: mt-playbook-builder
description: Write, review and maintain chapters of the Made Tech Delivery Playbook in its locked six-part structure, house style and quality rules. Use when drafting or editing a Playbook chapter, quick guide or blank template, checking a draft against the Playbook rules, or adding content for a phase, hub or capability of UK public sector digital delivery.
---

# Made Tech Playbook builder

Use this skill to write or review content for the Made Tech Delivery Playbook: a practical operating guide for delivering digital, data and technology outcomes in the UK public sector. It is for Made Tech's internal use.

## What is in this skill

- \`skill-rules.md\`: the full rulebook. Read it before drafting or reviewing anything. Rules marked Decision were set by the Playbook owner and are not to be changed.
- \`templates/chapter-skeleton.md\`: the blank six-part chapter. Start every new chapter from it.
- \`references/master-table-of-contents.md\`: the approved structure, so new content goes in the right place.
- \`references/\`: gold-standard examples to copy for depth and tone:
${examples.map(([, target, why]) => `  - \`references/${target}\`: ${why[0].toLowerCase()}${why.slice(1)}`).join('\n')}
  - \`references/quick-guide-raise-a-change.md\`: a one-page quick guide.
- \`templates/\`: the library of 54 blank templates, to reuse or to model new ones on.

## How to write a chapter

1. Read \`skill-rules.md\`, then the reference example closest to what you are writing.
2. Confirm where the chapter sits in \`references/master-table-of-contents.md\`. If it is not there, ask before inventing a new place for it.
3. Copy \`templates/chapter-skeleton.md\` and keep the six part headings exactly as written:
   1. Purpose and when to use it
   2. Roles and responsibilities (DDaT RACI)
   3. Step-by-step execution and cadence
   4. Key artefacts and templates
   5. Public sector anti-patterns and common pitfalls
   6. Definition of Done and stage-gate readiness
4. Write each part to the part-by-part rules in section 4 of \`skill-rules.md\`.
5. Put every blank checklist, RACI matrix, outline or log in its own file under \`templates/<chapter-slug>/\`, and name it in part 4.
6. Check the draft against the checklist below before you present it.

Reference pages, such as a glossary or a list of recordings, do not use the six parts. Quick guides are one-page checklists that link to their parent chapter and name the templates to copy.

## Rules that are never broken

- **Seven phases, in this order:** ${lifecycle}. Never use "Retirement" or reduce the lifecycle to the five GDS phases.
- **Four capability pillars and 17 practices:**
${practiceList}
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
- When a chapter introduces a checklist, RACI matrix, kick-off outline or log, add a clean, unfilled Markdown version at the end of your response under a \`### Reusable Asset: [Template Name]\` heading.
- When the Playbook owner gives feedback or sets a standard, summarise it as a bulleted **Playbook Rule** so it can be added to \`skill-rules.md\`.
- GOV.UK addresses in the Playbook have not all been checked online. If you add or rely on one, say that it needs verifying.

## Template library

${templateFolders}
`);

// ---------- mt-delivery-practitioner ----------
fresh('mt-delivery-practitioner');
mkdirSync(at('skills/mt-delivery-practitioner/references'), { recursive: true });
copyDir('src/chapters', 'skills/mt-delivery-practitioner/references/chapters');
copyDir('src/guides', 'skills/mt-delivery-practitioner/references/quick-guides');

const index = ['# Playbook index', '', 'Every chapter, reference page and quick guide in this skill, with the file to read.', ''];
const routing = [];
for (const hub of hubs) {
  const rows = hub.children.map(chapter => [chapter, sourceOf(hub, chapter)]).filter(([, source]) => source);
  if (!rows.length) continue;
  index.push(`## ${hub.title}`, '', '| Chapter | Read | What it covers |', '|---|---|---|', ...rows.map(([chapter, source]) => `| ${chapter.title} | \`references/chapters/${source}\` | ${firstSentence(chapter.description)} |`), '');
  routing.push(...rows.map(([chapter, source]) => `| ${chapter.phase ? `Working in or planning the ${chapter.title} phase` : chapter.title} | \`references/chapters/${source}\` |`));
}
index.push('## Quick guides', '', 'One-page checklists. Each links to its parent chapter.', '', '| I want to... | Read |', '|---|---|', ...tasks.map(task => `| ${task.title} | \`references/quick-guides/${task.id}.md\` |`), '');
index.push('## Links inside the chapters', '', 'Chapters link to each other with app routes such as `#/playbooks/delivery-by-phase/discovery`. Use this table to find the file for a route.', '', '| Route | File |', '|---|---|');
for (const hub of hubs) for (const chapter of hub.children) { const source = sourceOf(hub, chapter); if (source) index.push(`| \`#${chapter.path}\` | \`references/chapters/${source}\` |`); }
index.push('');
writeFileSync(at('skills/mt-delivery-practitioner/references/index.md'), index.join('\n'));

writeFileSync(at('skills/mt-delivery-practitioner/SKILL.md'), `---
name: mt-delivery-practitioner
description: Apply the Made Tech Delivery Playbook to real UK public sector digital delivery work. Use when planning or running an Advisory, Proposal, Discovery, Alpha, Beta, Live or Exit phase, starting a project, running a RAID log, reporting progress and money, raising a change, preparing for a GDS service assessment, clarifying roles and capabilities, or when a blank delivery template such as a RACI, kick-off outline, readiness checklist, decision log or stakeholder register is needed.
---

# Made Tech delivery practitioner

Use this skill to give Made Tech delivery teams practical, Playbook-based guidance and ready-to-use templates for delivering digital, data and technology outcomes in the UK public sector. It is for Made Tech's internal use: the reference pages include internal links, tool names and colleagues' names.

## What is in this skill

- \`references/index.md\`: every chapter, reference page and quick guide, with the file to read. Start here if the routing table below does not cover the question.
- \`references/chapters/\`: the 39 approved Playbook chapters and reference pages.
- \`references/quick-guides/\`: eight one-page checklists for common tasks.
- \`templates/\`: 54 blank templates, plus the chapter skeleton.
- \`skill-rules.md\`: the Playbook's rules. Read section 8, Red lines, before giving advice that departs from a chapter.

## How to help

1. Work out the phase the person is in and the task they are doing. Ask if it is not clear.
2. Read the matching quick guide or chapter. Do not answer from memory when a chapter covers the question.
3. Give the steps they need now, in order, in plain language. Lead with what to do on Monday morning.
4. Offer the blank template that goes with the task. Read it from \`templates/\` and give it in full, unfilled or filled with what they have told you.
5. Say who is accountable, using the chapter's RACI. The client Service Owner owns the client's decisions.
6. Point out the anti-pattern they are closest to, from part 5 of the chapter, if there is one.
7. Finish with the evidence that shows the work is done, from part 6.

Each chapter has the same six parts: purpose and when to use it; roles and RACI; steps and cadence; artefacts and templates; anti-patterns; Definition of Done and stage gate. Go straight to the part that answers the question.

## Find the right file

| Situation | Read |
|---|---|
${tasks.map(task => `| "${task.title}" | \`references/quick-guides/${task.id}.md\` |`).join('\n')}
${routing.join('\n')}

## The lifecycle

Seven phases, in this order: ${lifecycle}. Advisory, Proposal and Exit are Made Tech's commercial bookends around the GDS phases. Never reduce the lifecycle to five phases or call the last one "Retirement".

Four capability pillars hold 17 practices:

${practiceList}

## Templates

${templateFolders}

Every phase chapter's readiness checklist matches its Definition of Done line for line. Use square-bracket placeholders, such as \`[name]\`, for anything the person still has to fill in.

## Rules for your answers

- **UK English**, plain and direct. No jargon.
- **Stay with the Playbook.** If the Playbook does not cover something, say so, and then give your best practical advice, clearly labelled as yours.
- **Never invent** Register entries, client examples, links or figures.
- **Legacy text is word for word.** When you quote a Register title or description or a legacy passage, keep it exactly, including American spellings.
- **Respect sharing cautions.** Where an entry carries a bold caution, repeat it, and remind the person to check client approval before sharing outside Made Tech.
- **Security, privacy and accessibility are part of the work** in every phase: NCSC principles, DPIA, WCAG 2.2 AA and inclusive research. Never suggest leaving them to the end, and never suggest real personal data in a prototype or prototype code in production.
- **Outcome over output.** Prefer thin slices, early value and measurable outcomes to fixed milestones.
- **Build client capability.** Include pairing, coaching and handover in what you suggest.
- **Challenge bureaucracy.** If someone asks for a process that adds paperwork without reducing risk, or that would put a GDS service assessment at risk, say so and offer a leaner way.
- **Stopping is a legitimate outcome.** Stage gates can end in proceed, change direction or stop.

## Things to say plainly

- The Register tables in the chapters list only the entries each chapter's steps use. The full Register of 1,034 entries is in the Playbook web app, not in this skill.
- The GOV.UK addresses in the chapters have not been checked online. Tell the person to confirm current Service Manual guidance, and the wording of the Service Standard points, before relying on them for an assessment.
- This skill gives delivery guidance, not legal, commercial or HR advice. Point people to Commercial and Legal, their Account Lead or the people team for those.
`);

console.log('Built skills/mt-playbook-builder and skills/mt-delivery-practitioner');
