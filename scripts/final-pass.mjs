// Pre-launch pass (section 9 of skill-rules.md). Usage: node scripts/final-pass.mjs
// Writes final-pass-report.md. It does not go online: GOV.UK links are listed for a person to check.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pages, resolveRoute } from '../src/routes.js';
import { artefacts } from '../src/artefacts.js';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const list = dir => readdirSync(new URL(dir, root), { recursive: true }).filter(name => name.endsWith('.md')).map(name => `${dir}/${name}`);
const chapters = list('src/chapters');
const guides = list('src/guides');
const templates = list('templates');
const authored = [...chapters, ...guides, ...templates, 'skill-rules.md', 'README.md'];
const legacy = read('src/registerData.js').replace(/\\n/g, ' ').replace(/\\"/g, '"').replace(/\s+/g, ' ');

// American spellings and other forms the Playbook does not use in its own narrative.
const american = /\b(\w+iz(?:e|es|ed|ing|ation|ations)|center(?:s|ed)?|colou?r(?!\w)|color\w*|behavior\w*|favor\w*|honor\w*|labor\b|program(?!me|m)\b|programs\b|artifact\w*|license(?=\s+(?:is|are|for|costs?|fees?|terms|agreement))|catalog\b|modeling|modeled|labeled|labeling|canceled|traveled|fulfill\b|enrollment|judgment|analyze\w*|organization\w*|while\s+on|gotten)\b/gi;
const allowed = /^(size|sizes|sized|sizing|prize|seize\w*|capsize\w*|citizen\w*|horizon\w*|colour)$/i;
const findings = [];
let legacyHits = 0;
for (const file of authored) {
  read(file).split('\n').forEach((line, index) => {
    for (const match of line.matchAll(american)) {
      if (allowed.test(match[0])) continue;
      if (/#[\w-]*$/.test(line.slice(0, match.index))) continue; // a Slack channel name
      const around = line.slice(Math.max(0, match.index - 25), match.index + match[0].length + 25).replace(/\]\(#[^)]*\)/g, '').replace(/\s+/g, ' ').trim();
      const probe = line.slice(Math.max(0, match.index - 12), match.index + match[0].length + 12).replace(/\s+/g, ' ');
      const after = line.slice(match.index, match.index + match[0].length + 14).replace(/\s+/g, ' ').trim();
      const before = line.slice(Math.max(0, match.index - 14), match.index + match[0].length).replace(/\s+/g, ' ').trim();
      if (legacy.includes(probe.trim()) || legacy.includes(after) || legacy.includes(before)) legacyHits += 1;
      else findings.push({ file, line: index + 1, word: match[0], around });
    }
  });
}

// Links
const govuk = new Map();
const external = new Map();
let localLinks = 0;
const broken = [];
for (const file of [...chapters, ...guides]) {
  const source = read(file);
  for (const [, href] of source.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (href.startsWith('#/')) { localLinks += 1; if (resolveRoute(href).kind !== 'page') broken.push(`${file}: ${href}`); }
    else if (href.includes('gov.uk')) govuk.set(href, [...(govuk.get(href) ?? []), file]);
    else { const host = new URL(href).host; external.set(host, (external.get(host) ?? 0) + 1); }
  }
}
const badRoutes = pages.filter(page => resolveRoute(`#${page.path}`).kind !== 'page');
const missingTemplates = [];
for (const file of [...chapters, ...guides]) for (const [path] of read(file).matchAll(/templates\/[a-z0-9/-]+\.md/g)) if (!templates.includes(path)) missingTemplates.push(`${file}: ${path}`);
const assets = new Set(artefacts.filter(item => item.asset).map(item => `templates/${item.asset}.md`));
const unused = templates.filter(path => path !== 'templates/chapter-skeleton.md' && !assets.has(path));
const drafts = [...chapters, ...guides].filter(file => read(file).includes('Draft v0.1'));

const out = ['# Final pre-launch pass', '', `Run on ${new Date().toISOString().slice(0, 10)} by \`node scripts/final-pass.mjs\`. The script does not go online.`, '',
  '## Summary', '', '| Check | Result |', '|---|---|',
  `| Routes that resolve | ${pages.length - badRoutes.length} of ${pages.length} |`,
  `| Local links in chapters and guides that resolve | ${localLinks - broken.length} of ${localLinks} |`,
  `| Template paths named in chapters and guides that exist | ${missingTemplates.length ? `${missingTemplates.length} missing` : 'All'} |`,
  `| Blank templates, excluding the chapter skeleton | ${templates.length - 1} |`,
  `| Templates not listed in the library | ${unused.length} |`,
  `| Chapters and reference pages | ${chapters.length} |`,
  `| Quick guides | ${guides.length} |`,
  `| Pages still marked Draft v0.1 | ${drafts.length} |`,
  `| GOV.UK links to check online | ${govuk.size} distinct |`,
  `| Possible American spellings in our own narrative | ${findings.length} |`,
  `| American spellings inside word-for-word Register and legacy text, left as written | ${legacyHits} |`,
  '', '## GOV.UK links: NOT VERIFIED', '',
  'These addresses were written without access to GOV.UK and have not been opened. Before launch, open each one, confirm it loads and points to the intended guidance, and confirm the Service Standard point numbers and titles quoted in the chapters are current.', '',
  '| Address | Checked | Used in |', '|---|---|---|',
  ...[...govuk].map(([href, files]) => `| ${href} | No | ${[...new Set(files)].map(file => file.replace('src/chapters/', '')).join(', ')} |`),
  '', '## Other external links in chapters and guides', '', 'Not opened by this script. Most need a Made Tech sign-in.', '', '| Host | Links |', '|---|---|',
  ...[...external].sort((a, b) => b[1] - a[1]).map(([host, count]) => `| ${host} | ${count} |`),
  '', '## UK English', '',
  findings.length ? 'Possible American spellings in text written for this Playbook. Check each one.' : 'No American spellings were found in text written for this Playbook.', '',
  ...(findings.length ? ['| File | Line | Word | Context |', '|---|---|---|---|', ...findings.map(item => `| ${item.file} | ${item.line} | ${item.word} | ${item.around.replace(/\|/g, '/')} |`)] : []),
  '', '## Problems', '',
  ...(broken.length || missingTemplates.length || unused.length || drafts.length || badRoutes.length
    ? [...broken, ...missingTemplates, ...unused.map(path => `Not in the library: ${path}`), ...drafts.map(file => `Still a draft: ${file}`), ...badRoutes.map(page => `Route does not resolve: ${page.path}`)].map(line => `- ${line}`)
    : ['None found.']),
  ''];
writeFileSync(new URL('final-pass-report.md', root), out.join('\n'));
console.log(out.slice(4, 20).join('\n'));
console.log(findings.slice(0, 40));
