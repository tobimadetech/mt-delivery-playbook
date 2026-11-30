import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { capabilities, chapters, checkDestination, filterItems, hubs, phases, tasks } from './content.js';
import { artefacts, artefactTypes, filterArtefacts, ownerRulings, phaseRegister } from './artefacts.js';
import { capabilityTabs, communities, faqs, glossary, learningPaths, pageContent, phaseDescriptions, phaseGuidance, recordings, registerEntries, registerTopics } from './registerData.js';
import { pillarOf, practiceNames, practices, registerCount } from './register.js';
import { markdownSearchText, parseBlocks, parseInline, safeHref } from './markdownParser.js';
import { pages, resolveRoute } from './routes.js';

test('every hub, chapter and task opens its own local page with original content', () => {
  const resources = [...hubs, ...chapters, ...tasks];
  assert.equal(new Set(resources.map(item => item.path)).size, resources.length);
  for (const resource of resources) {
    const route = resolveRoute(`#${resource.path}`);
    assert.equal(route.kind, 'page');
    assert.equal(route.page.id, resource.id);
    assert.equal(route.page.description, resource.description);
  }
});

test('routes support home, trailing slashes and explicit not-found pages', () => {
  for (const hash of ['', '#', '#/']) assert.equal(resolveRoute(hash).kind, 'home');
  assert.equal(resolveRoute('#/playbooks/universal/').page.id, 'universal');
  assert.equal(resolveRoute('#/guides/run-a-raid-log').page.kind, 'guide');
  for (const hash of ['#/not-a-page', '#resources', '#/playbooks/%invalid']) {
    assert.equal(resolveRoute(hash).kind, 'not-found');
  }
});

test('search matches both titles and descriptions, ignoring case and surrounding whitespace', () => {
  assert.deepEqual(filterItems(tasks, '  GDS EVIDENCE  ').map(item => item.id), ['assessment']);
  assert.deepEqual(filterItems(tasks, 'financial').map(item => item.id), ['reporting']);
  assert.equal(filterItems(hubs, 'made tech').length, 1);
  assert.deepEqual(filterItems(chapters, 'burn rate').map(item => item.title), ['Managing budget and costs']);
});

test('empty search restores all items and unknown terms produce no matches', () => {
  assert.deepEqual(filterItems(tasks, ' \n '), tasks);
  assert.deepEqual(filterItems(hubs, 'no-such-resource'), []);
  assert.deepEqual(filterItems(tasks, 'ＧＤＳ').map(item => item.id), ['assessment']);
});

test('chapter search includes rendered body text without indexing hidden comments or link URLs', () => {
  const source = '# Title\n\nA **distinctive** paragraph and [visible label](https://example.test/secret-path).\n\n<!-- hidden phrase -->\n\n| Header | Value |\n|---|---|\n| Cell | Needle |\n\n- item words';
  const content = { chapter: markdownSearchText(source) };
  const items = [{ id: 'chapter', title: 'Chapter', description: 'Summary' }];
  assert.deepEqual(filterItems(items, 'chapter distinctive needle', content), items);
  assert.deepEqual(filterItems(items, 'visible label', content), items);
  assert.deepEqual(filterItems(items, 'hidden phrase', content), []);
  assert.deepEqual(filterItems(items, 'secret-path', content), []);
});

test('destinations must be absolute HTTPS links without embedded credentials', () => {
  for (const value of ['', ' ', undefined, '/page', 'javascript:alert(1)', 'http://example.test', 'https://user:password@example.test', 'not a URL']) {
    assert.equal(checkDestination(value).href, null);
    assert.ok(checkDestination(value).error);
  }
  assert.deepEqual(checkDestination(' https://example.test/playbook?tab=resources#phase '), {
    href: 'https://example.test/playbook?tab=resources#phase',
    error: null,
  });
});

test('the lifecycle has seven phases, each with its own chapter under Delivery by phase', () => {
  assert.deepEqual(phases, ['Advisory', 'Proposal', 'Discovery', 'Alpha', 'Beta', 'Live', 'Exit']);
  const phaseHub = hubs.find(hub => hub.id === 'phases');
  assert.deepEqual(phaseHub.children.filter(chapter => chapter.phase).map(chapter => chapter.phase), phases);
  assert.equal(resolveRoute('#/playbooks/delivery-by-phase/discovery').page.kind, 'chapter');
});

test('approved structural moves are in place', () => {
  const parentOf = title => hubs.find(hub => hub.children.some(chapter => chapter.title === title)).id;
  assert.equal(parentOf('Role charters'), 'capabilities');
  assert.equal(parentOf('GOV.UK service assessments'), 'phases');
});

test('every quick guide points at a chapter or hub that exists', () => {
  for (const task of tasks) assert.equal(resolveRoute(`#${task.related}`).kind, 'page', task.title);
});

test('the Register export holds 1,034 entries with valid tags', () => {
  assert.equal(registerEntries.length, 1034);
  assert.equal(new Set(registerEntries.map(entry => entry.id)).size, 1034);
  assert.equal(practiceNames.length, 17);
  assert.deepEqual(Object.keys(practices), capabilities);
  for (const entry of registerEntries) {
    assert.ok(entry.title && entry.link && entry.description, entry.id);
    assert.ok(entry.types.length > 0 && entry.types.every(type => artefactTypes.includes(type)), entry.id);
    assert.ok(entry.phases.length > 0 && entry.phases.every(phase => phase === 'Any' || phases.includes(phase)), entry.id);
    assert.ok(entry.practices.length > 0 && entry.practices.every(name => practiceNames.includes(name)), entry.id);
    assert.ok(entry.topics.every(topic => registerTopics.includes(topic)), entry.id);
  }
});

test('artefacts merge the Register with Playbook templates, and filter by each tag', () => {
  assert.equal(new Set(artefacts.map(item => item.id)).size, artefacts.length);
  assert.equal(filterArtefacts(artefacts, { source: 'legacy' }).length, 1034);
  for (const item of artefacts) {
    assert.ok(item.capabilities.length > 0 && item.capabilities.every(name => capabilities.includes(name)), item.id);
    assert.ok(item.practices.every(name => item.capabilities.includes(pillarOf(name))), item.id);
    assert.equal(Boolean(item.asset), item.source === 'playbook', item.id);
    assert.ok(!item.link || item.link.startsWith('https://'), item.id);
    assert.equal('tagConfirmed' in item, false, item.id);
  }
  for (const phase of phases) assert.ok(filterArtefacts(artefacts, { phase, source: 'playbook' }).length >= 4, phase);
  assert.ok(filterArtefacts(artefacts, { topic: 'RAID management' }).some(item => item.asset === 'shared/raid-log'));
  const discovery = filterArtefacts(artefacts, { phase: 'Discovery', practice: 'User Research' });
  assert.ok(discovery.length > 0 && discovery.every(item => item.practices.includes('User Research') && item.phases.includes('Discovery')));
  assert.ok(filterArtefacts(artefacts, { type: 'Runbook' }).every(item => item.types.includes('Runbook')));
  assert.ok(filterArtefacts(artefacts, { query: '  ETHICS screener ' }).some(item => item.title === 'ethics screener'));
  assert.deepEqual(filterArtefacts(artefacts, { phase: 'Retirement' }), []);
  assert.deepEqual(filterArtefacts(artefacts), artefacts);
});

test('sharing cautions follow the owner rulings and the de-branded flag', () => {
  const byId = id => artefacts.find(item => item.id === id);
  assert.equal(byId('moj-electronic-monitoring-data-service-live-feed-plan').note, '[Internal WIP Exemplar — verify client approval before external sharing]');
  assert.equal(byId('dhsc-get-adult-social-care-data').note, '[Internal case study — verify client approval before external sharing]');
  for (const item of artefacts.filter(entry => entry.source === 'legacy')) {
    if (item.client && item.deBranded === 'No' && item.format !== 'External page') assert.ok(item.note, item.id);
    if (!item.client) assert.equal(item.note, undefined, item.id);
  }
});

test('phase summaries are word for word from the Register workbook', () => {
  for (const phase of ['Proposal', 'Discovery', 'Alpha', 'Beta', 'Live', 'Exit']) {
    const chapter = chapters.find(item => item.phase === phase);
    assert.equal(chapter.legacy, true, phase);
    assert.equal(chapter.description, phaseDescriptions[phase], phase);
  }
  assert.equal(phaseDescriptions.Advisory, 'To be introduced');
  assert.notEqual(chapters.find(item => item.phase === 'Advisory').legacy, true);
});

test('Register counts are computed for every phase and practice', () => {
  for (const phase of phases) {
    const total = registerCount(phase);
    assert.equal(total.core, phaseRegister(phase).length, phase);
    assert.ok(total.all >= total.core && total.runbooks > 0, phase);
    for (const name of practiceNames) assert.ok(registerCount(phase, name), `${phase} ${name}`);
  }
  assert.equal(registerCount('Retirement'), null);
  assert.deepEqual(Object.keys(phaseGuidance), ['Proposal', 'Discovery', 'Alpha', 'Beta', 'Live', 'Exit']);
  for (const lines of Object.values(phaseGuidance)) assert.deepEqual(Object.keys(lines).sort(), [...practiceNames].sort());
});

const standardParts = [
  '1. Purpose and when to use it',
  '2. Roles and responsibilities (DDaT RACI)',
  '3. Step-by-step execution and cadence',
  '4. Key artefacts and templates',
  '5. Public sector anti-patterns and common pitfalls',
  '6. Definition of Done and stage-gate readiness',
];

for (const phase of phases) {
  test(`the ${phase} chapter has the six standard parts and names every ${phase} artefact`, () => {
    const chapter = chapters.find(item => item.phase === phase);
    const source = readFileSync(new URL(`./chapters/${chapter.slug}.md`, import.meta.url), 'utf8');
    const blocks = parseBlocks(source);
    assert.deepEqual(blocks.filter(block => block.type === 'heading' && block.level === 2).map(block => block.text), standardParts);
    assert.ok(source.includes(chapter.description), 'opens with the legacy description');
    const cell = text => text.replace(/\|/g, '/').replace(/\s+/g, ' ').trim();
    for (const item of filterArtefacts(artefacts, { phase, source: 'playbook' })) assert.ok(source.includes(item.title), item.title);
    // Every Register row in part 4 is word for word from the Register, and owner-ruled entries are always listed.
    const register = phaseRegister(phase);
    const rows = blocks.filter(block => block.type === 'table' && block.header[1] === 'Capability and practice').flatMap(table => table.rows);
    assert.ok(rows.length >= 3, 'part 4 lists Register entries');
    for (const row of rows) {
      const item = register.find(entry => row[0] === `${cell(entry.title)}${entry.note ? ` **${entry.note}**` : ''}` && row[2] === cell(entry.description));
      assert.ok(item, row[0]);
      assert.equal(row[1], item.capabilities.map(pillar => `${pillar}: ${item.practices.filter(name => pillarOf(name) === pillar).join(', ')}`).join('; '), row[0]);
    }
    for (const item of register.filter(entry => ownerRulings[entry.id])) assert.ok(rows.some(row => row[0].startsWith(item.title)), item.title);
    assert.equal(filterArtefacts(artefacts, { phase, source: 'legacy' }).length, registerCount(phase).all, 'the library holds every Register entry for the phase');
    assert.equal(source.includes('to confirm)'), false, 'no unconfirmed tags');
    for (const [name, line] of Object.entries(phaseGuidance[phase] ?? {})) assert.ok(source.includes(`| ${name} | ${pillarOf(name)} | ${cell(line)} |`), name);
    for (const table of blocks.filter(block => block.type === 'table')) {
      for (const row of table.rows) assert.equal(row.length, table.header.length, row[0]);
      if (table.header[0] === 'Activity' && table.header.length >= 10) {
        for (const row of table.rows) assert.equal(row.filter(cell => /^A(\/R)?$/.test(cell)).length, 1, `one A: ${row[0]}`);
      }
    }
  });
}

const hubPages = {
  universal: { 'purpose-and-principles': 'purpose-and-principles', 'working-in-government': 'working-in-government', 'commercial-ethics-and-data': 'commercial-ethics-data', 'delivery-engagement-types': 'delivery-engagement-types', 'social-value': 'social-value', 'rapid-feedback-loops': 'rapid-feedback-loops', 'security-privacy-and-accessibility': null, 'capability-building-and-handover': null },
  account: { 'project-initiation': 'project-initiation', 'contractual-commitments': 'contractual-commitments', 'delivery-control': 'delivery-control', 'track-progress-and-reporting': 'reporting', 'managing-budget-and-costs': 'managing-budget-and-costs', 'raid-management': 'raid-management', 'change-control': 'change-control', 'decision-logs': 'decision-logs', 'stakeholder-management': 'stakeholder-management', 'delivery-operations': 'delivery-operations', 'delivery-assurance': 'delivery-assurance' },
};

hubPages.capabilities = { 'role-charters': 'role-charters', 'delivery-and-pmo': null, technology: null, 'strategy-and-design': null, 'managed-services': null, 'capability-by-phase': null };
hubPages['delivery-by-phase'] = { 'govuk-service-assessments': 'govuk-service-assessments' };

for (const [hubId, slugs] of Object.entries(hubPages)) {
  test(`every ${hubId} chapter has the six parts, a valid RACI and its legacy text word for word`, () => {
    const hub = hubs.find(item => item.id === (hubId === 'delivery-by-phase' ? 'phases' : hubId));
    if (hubId !== 'delivery-by-phase') assert.deepEqual(hub.children.map(chapter => chapter.slug), Object.keys(slugs));
    for (const slug of Object.keys(slugs)) assert.ok(hub.children.some(chapter => chapter.slug === slug), slug);
    const localLinks = text => text.replace(/\]\(page:([a-z0-9-]+)\)/g, '](#');
    for (const [slug, pageId] of Object.entries(slugs)) {
      const source = readFileSync(new URL(`./chapters/${hubId}/${slug}.md`, import.meta.url), 'utf8');
      const blocks = parseBlocks(source);
      assert.deepEqual(blocks.filter(block => block.type === 'heading' && block.level === 2).map(block => block.text), standardParts, slug);
      for (const table of blocks.filter(block => block.type === 'table')) {
        for (const row of table.rows) assert.equal(row.length, table.header.length, `${slug}: ${row[0]}`);
        if (table.header[0] === 'Activity') for (const row of table.rows) assert.equal(row.filter(cell => /^A(\/R)?$/.test(cell)).length, 1, `${slug}: ${row[0]}`);
      }
      assert.ok(blocks.some(block => block.type === 'list' && block.items.some(item => item.task)), `${slug} has checklists`);
      for (const asset of source.match(/`templates\/[a-z0-9/-]+\.md`/g) ?? []) assert.ok(readFileSync(new URL(`../${asset.slice(1, -1)}`, import.meta.url), 'utf8').trim(), asset);
      if (!pageId) continue;
      const legacy = pageContent[pageId];
      const flat = text => text.replace(/\s+/g, ' ');
      const body = flat(source);
      for (const line of legacy.intro.split('\n').filter(part => part.trim())) assert.ok(body.includes(flat(line.trim())), `${slug} intro`);
      for (const section of legacy.sections) {
        assert.ok(source.includes(`#### ${section.heading}`), `${slug}: ${section.heading}`);
        for (const line of section.body.split('\n').filter(part => part.trim())) {
          const start = flat(localLinks(line.trim())).split('](#')[0];
          assert.ok(body.includes(start), `${slug}: ${section.heading}`);
        }
      }
      for (const [phase, line] of Object.entries(legacy.inEachPhase)) assert.ok(body.includes(`| ${phase} | ${flat(localLinks(line)).split('](#')[0]}`), `${slug}: ${phase}`);
      for (const ref of legacy.refs) assert.ok(source.includes(registerEntries.find(entry => entry.id === ref).description.replace(/\|/g, '/').replace(/\s+/g, ' ').trim()), `${slug}: ${ref}`);
    }
  });
}

test('capability chapters carry every practice tab and the full matrix word for word', () => {
  const flat = text => text.replace(/\s+/g, ' ');
  const local = text => text.replace(/\]\(page:[a-z0-9-]+\)/g, '](#');
  const read = slug => flat(readFileSync(new URL(`./chapters/capabilities/${slug}.md`, import.meta.url), 'utf8'));
  const matrix = read('capability-by-phase');
  const charters = read('role-charters');
  for (const chapter of chapters.filter(item => item.capability)) {
    const body = read(chapter.slug);
    for (const name of practices[chapter.capability]) {
      assert.ok(body.includes(`#### ${name}`), name);
      for (const [section, text] of Object.entries(capabilityTabs[name])) {
        for (const line of text.split('\n').filter(part => part.trim())) assert.ok(body.includes(flat(local(line.trim())).split('](#')[0]), `${name}: ${section}`);
      }
      for (const [phase, lines] of Object.entries(phaseGuidance)) assert.ok(matrix.includes(lines[name].replace(/\|/g, '/')), `${name} ${phase}`);
      for (const line of capabilityTabs[name]['Role charters'].split('\n')) {
        const charter = /^- \[(.+?)\]/.exec(line.trim());
        if (charter) assert.ok(charters.includes(`| ${charter[1]} | ${name} |`), charter[1]);
      }
    }
  }
});

test('Learning and Community pages list every published item from the workbook', () => {
  const read = slug => readFileSync(new URL(`./chapters/learning/${slug}.md`, import.meta.url), 'utf8');
  const cell = text => text.replace(/\|/g, '/').replace(/\s+/g, ' ').trim();
  assert.deepEqual(hubs.find(hub => hub.id === 'learning').children.map(chapter => chapter.slug), ['learning-paths', 'recordings', 'communities-of-practice', 'faq', 'glossary', 'contributing']);
  assert.equal(recordings.length, 67);
  for (const item of recordings) assert.ok(read('recordings').includes(`](${item.link})`) && read('recordings').includes(cell(item.summary)), item.title);
  for (const item of learningPaths) assert.ok(read('learning-paths').includes(`## ${item.title}`) && read('learning-paths').includes(item.link), item.title);
  for (const item of communities) assert.ok(read('communities-of-practice').includes(item.link), item.name);
  for (const item of faqs) assert.ok(read('faq').includes(`### ${item.question}`), item.question);
  for (const item of glossary) assert.ok(read('glossary').includes(`| **${item.term}** | ${cell(item.definition)} |`), item.term);
  const contributing = read('contributing');
  for (const pageId of ['how-to-write', 'add-to-the-playbook']) for (const section of pageContent[pageId].sections.filter(part => part.heading !== 'In each phase')) assert.ok(contributing.includes(`### ${section.heading}`), section.heading);
  for (const source of [read('recordings'), read('glossary'), contributing]) for (const table of parseBlocks(source).filter(block => block.type === 'table')) for (const row of table.rows) assert.equal(row.length, table.header.length, row[0]);
});

test('every quick guide is a one-page checklist whose links and templates resolve', () => {
  for (const task of tasks) {
    const source = readFileSync(new URL(`./guides/${task.id}.md`, import.meta.url), 'utf8');
    const blocks = parseBlocks(source);
    assert.equal(blocks[0].text, task.title, task.id);
    assert.ok(blocks.filter(block => block.type === 'list').flatMap(block => block.items).filter(item => item.task).length >= 10, `${task.id} is a checklist`);
    assert.ok(source.split('\n').length <= 90, `${task.id} fits on a page`);
    assert.ok(source.includes(`](#${task.related})`), `${task.id} links to its parent chapter`);
    assert.ok(source.includes('## Templates to copy') || source.includes('## The blank templates'), task.id);
  }
});

test('every local link and template path in chapters and guides resolves', () => {
  const files = readdirSync(new URL('./chapters/', import.meta.url), { recursive: true }).filter(name => name.endsWith('.md')).map(name => `./chapters/${name}`)
    .concat(tasks.map(task => `./guides/${task.id}.md`));
  assert.equal(files.length, 39 + 8);
  for (const file of files) {
    const source = readFileSync(new URL(file, import.meta.url), 'utf8');
    for (const [, route] of source.matchAll(/\]\((#\/[^)\s]*)\)/g)) assert.equal(resolveRoute(route).kind, 'page', `${file}: ${route}`);
    for (const [path] of source.matchAll(/templates\/[a-z0-9/-]+\.md/g)) assert.ok(readFileSync(new URL(`../${path}`, import.meta.url), 'utf8').trim(), `${file}: ${path}`);
    assert.equal(source.includes('Draft v0.1'), false, file);
    assert.equal(/\(page:/.test(source), false, file);
  }
});

test('the template library has 54 templates and the chapter skeleton, each one used', () => {
  const templates = readdirSync(new URL('../templates/', import.meta.url), { recursive: true }).filter(name => name.endsWith('.md'));
  assert.equal(templates.length, 55);
  const used = new Set(artefacts.filter(item => item.asset).map(item => `${item.asset}.md`));
  for (const name of templates.filter(file => file !== 'chapter-skeleton.md')) assert.ok(used.has(name), name);
  assert.equal(pages.length, 55);
});

test('each readiness checklist matches its chapter Definition of Done line for line', () => {
  const tasksIn = text => parseBlocks(text).filter(block => block.type === 'list').flatMap(block => block.items).filter(item => item.task).map(item => item.text);
  for (const slug of phases.map(phase => phase.toLowerCase())) {
    const chapter = readFileSync(new URL(`./chapters/${slug}.md`, import.meta.url), 'utf8');
    const checklist = readFileSync(new URL(`../templates/${slug}/${slug}-readiness-checklist.md`, import.meta.url), 'utf8');
    assert.deepEqual(tasksIn(checklist), tasksIn(chapter.slice(chapter.indexOf('## 6. Definition of Done'))), slug);
  }
});

test('every blank template named by an artefact exists', () => {
  for (const item of artefacts.filter(entry => entry.asset)) {
    assert.ok(readFileSync(new URL(`../templates/${item.asset}.md`, import.meta.url), 'utf8').trim(), item.asset);
  }
});

test('the Markdown parser handles the blocks and inline styles chapters use', () => {
  const blocks = parseBlocks('# Title\n\nSome **bold** text.\n\n- one\n- two\n\n1. first\n\n- [ ] to do\n\n| A | B |\n|---|---|\n| 1 | 2 |\n\n> Note\n\n## Title\n<!-- hidden -->');
  assert.deepEqual(blocks.map(block => block.type), ['heading', 'paragraph', 'list', 'list', 'list', 'table', 'quote', 'heading']);
  assert.equal(blocks[2].ordered, false);
  assert.equal(blocks[3].ordered, true);
  assert.equal(blocks[4].items[0].task, true);
  assert.deepEqual(blocks[5].rows, [['1', '2']]);
  assert.deepEqual([blocks[0].id, blocks[7].id], ['title', 'title-2']);
  assert.deepEqual(parseInline('a **b** `c` [d](#/x)').map(token => token.type), ['text', 'strong', 'text', 'code', 'text', 'link']);
});

test('Markdown links must be local routes or absolute HTTPS links', () => {
  assert.equal(safeHref('#/playbooks/universal'), '#/playbooks/universal');
  assert.equal(safeHref('https://www.gov.uk/service-manual'), 'https://www.gov.uk/service-manual');
  for (const href of ['javascript:alert(1)', 'http://example.test', '/page', 'https://user:pw@example.test']) assert.equal(safeHref(href), null);
  assert.deepEqual(parseInline('[x](javascript:alert(1))')[0], { type: 'text', text: 'x' });
});
