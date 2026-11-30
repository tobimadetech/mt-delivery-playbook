// Rebuilds the Register tables in part 4 of each phase chapter, and the
// "What each capability does" table in part 2, from src/registerData.js.
// Usage (from the project root): node scripts/generate-part4.mjs
// By default part 4 lists only the entries the chapter's own steps name, the phase's Delivery
// Management runbook, template and example, and any entry with a sharing caution the owner has
// ruled on. Every other entry stays in the filterable list on the page. Pass --full to list them all.
import { readFileSync, writeFileSync } from 'node:fs';
import { phaseRegister, ownerRulings } from '../src/artefacts.js';
import { practices, practiceNames, pillarOf, registerCount } from '../src/register.js';
import { phaseGuidance } from '../src/registerData.js';

const full = process.argv.includes('--full');
const phases = ['Advisory', 'Proposal', 'Discovery', 'Alpha', 'Beta', 'Live', 'Exit'];
const cell = text => text.replace(/\|/g, '/').replace(/\s+/g, ' ').trim();
const tag = item => item.capabilities.map(pillar => `${pillar}: ${item.practices.filter(name => pillarOf(name) === pillar).join(', ')}`).join('; ');
const order = item => Math.min(...item.practices.map(name => practiceNames.indexOf(name)));

for (const phase of phases) {
  const path = new URL(`../src/chapters/${phase.toLowerCase()}.md`, import.meta.url);
  let source = readFileSync(path, 'utf8');
  const all = phaseRegister(phase).sort((a, b) => order(a) - order(b) || a.title.localeCompare(b.title));
  const start0 = source.indexOf('### Runbooks\n');
  const end0 = source.indexOf('### Working templates in this chapter');
  if (start0 < 0 || end0 < start0) throw new Error(`Part 4 markers missing in ${phase}`);
  // Prose outside the generated tables. Longer titles are blanked first so that
  // "Discovery Template" is not matched inside "Support Engineering Discovery Template".
  const prose = source.slice(0, start0) + source.slice(end0);
  const named = item => {
    let text = prose;
    for (const other of all) if (other.title.length > item.title.length && other.title.includes(item.title)) text = text.split(other.title).join('');
    return text.includes(item.title);
  };
  const entries = full ? all : all.filter(item => named(item) || ownerRulings[item.id] || item.practices.includes('Delivery Management') && [`${phase} Runbook`, `${phase} Template`, `${phase} Example`].includes(item.title));
  const table = (type, name, what) => {
    const rows = entries.filter(item => item.types.includes(type));
    if (!rows.length) return '';
    return `### ${name}s\n\n| ${name} | Capability and practice | ${what} | Format |\n|---|---|---|---|\n`
      + rows.map(item => `| ${cell(item.title)}${item.note ? ` **${item.note}**` : ''} | ${tag(item)} | ${cell(item.description)} | ${item.format || 'Not stated'} |`).join('\n') + '\n\n';
  };
  const total = registerCount(phase);
  let part = table('Runbook', 'Runbook', 'What it covers') + table('Template', 'Template', 'What it is for') + table('Worked example', 'Worked example', 'What it shows');
  part += `### Register entries by practice\n\nThe Register holds ${total.all} entries for ${phase}: ${total.runbooks} runbooks, ${total.templates} templates and ${total.examples} worked examples${total.other ? `, and ${total.other} of other types, such as guides, references and recordings` : ''}. ${full ? 'The runbooks, templates and worked examples are all listed above.' : `The tables above list the ${entries.length} this chapter's steps use.`} Every entry is in the filterable list at the end of this chapter, with its exact capability and practice tags. An entry can carry more than one type or practice tag, so the rows below can add up to more than the total.\n\n`
    + '| Practice | Capability | Runbooks | Templates | Worked examples | Other types |\n|---|---|---|---|---|---|\n';
  for (const [pillar, names] of Object.entries(practices)) for (const name of names) {
    const count = registerCount(phase, name);
    part += `| ${name} | ${pillar} | ${count.runbooks} | ${count.templates} | ${count.examples} | ${count.other} |\n`;
  }
  const start = source.indexOf('### Runbooks\n');
  const end = source.indexOf('### Working templates in this chapter');
  if (start < 0 || end < start) throw new Error(`Part 4 markers missing in ${phase}`);
  source = source.slice(0, start) + part + '\n' + source.slice(end);

  const guidance = phaseGuidance[phase];
  const heading = `### What each capability does in ${phase}\n`;
  const next = '### How the disciplines work together';
  if (source.includes(heading)) source = source.slice(0, source.indexOf(heading)) + source.slice(source.indexOf(next));
  if (guidance) {
    const rows = practiceNames.filter(name => guidance[name]).map(name => `| ${name} | ${pillarOf(name)} | ${cell(guidance[name])} |`).join('\n');
    const block = `${heading}\nThese lines are word for word from the Capabilities and Roles pages of the Register workbook.\n\n| Practice | Capability | In ${phase} |\n|---|---|---|\n${rows}\n\n`;
    if (!source.includes(next)) throw new Error(`Part 2 marker missing in ${phase}`);
    source = source.replace(next, block + next);
  }
  writeFileSync(path, source);
  console.log(phase, entries.length, 'entries listed;', total.all, 'in Register;', source.split('\n').length, 'lines');
}
