"""Export the CMS Register workbook into app data and a Markdown summary.

Usage (from the project root):
    python3 scripts/export-register.py source-google-site/playbook-cms-register.xlsx

Writes:
    src/registerData.js   - Register entries the legacy site shows (Status Live, with
                            title, link, type and summary), plus per-phase guidance
    source-google-site/cleaned-md/cms-register-summary.md
Requires pandas and openpyxl.
"""
import json, re, sys
from collections import Counter
from pathlib import Path
import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
book = pd.read_excel(sys.argv[1], sheet_name=None, dtype=str)
hidden = {'Import rows', 'Import files'}


def sheet(name):
    d = book[name]
    return d.loc[:, ~d.columns.str.startswith('Unnamed')].dropna(how='all')


reg = sheet('Register')
lists = sheet('Lists')
caps = sheet('Capabilities')
TOPICS = sorted(lists['practice'].dropna().tolist(), key=len, reverse=True)
CAPABILITIES = caps['cap_name'].tolist()
PILLARS = {}
for _, row in caps.iterrows():
    PILLARS.setdefault(row.group_name, []).append(row.cap_name)
PHASES = ['Advisory', 'Proposal', 'Discovery', 'Alpha', 'Beta', 'Live', 'Exit']
NO_CLIENT = {'', 'none', 'generic', 'not stated', 'internal'}


def text(value):
    return '' if pd.isna(value) else re.sub(r'[ \t]+', ' ', str(value)).strip()


def split(value):
    return [part.strip() for part in text(value).split(',') if part.strip() and part.strip() != 'None']


def split_topics(value):
    # Topic names can contain commas ("Commercial, ethics and data"), so match known names.
    rest, found = text(value), []
    for topic in TOPICS:
        if topic in rest:
            found.append(topic)
            rest = rest.replace(topic, '')
    return [topic for topic in lists['practice'].dropna().tolist() if topic in found]


live = reg[reg.Status == 'Live']
shown = live.dropna(subset=['Title', 'Link', 'Type', 'Summary'])
entries, used = [], Counter()
for _, row in shown.iterrows():
    ref = text(row.ref) or re.sub(r'[^a-z0-9]+', '-', text(row.Title).lower()).strip('-')
    used[ref] += 1
    client = text(row.Client)
    entry = {
        'id': ref if used[ref] == 1 else f'{ref}-{used[ref]}',
        'title': text(row.Title),
        'link': text(row.Link),
        'types': split(row.Type),
        'format': text(row.Format),
        'description': text(row.Summary),
        'phases': split(row.Phase) or ['Any'],
        'practices': [name for name in split(row.Capability) if name in CAPABILITIES],
        'topics': split_topics(row.Practice),
        'client': '' if client.lower() in NO_CLIENT else client,
        'deBranded': text(row['De-branded']),
    }
    if text(row.priority).lower() == 'yes':
        entry['priority'] = True
    entries.append(entry)

# What each capability does in each phase, from the Capabilities and Roles tabs.
slug_to_name = dict(zip(caps.cap_slug, caps.cap_name))
slug_to_name['data-and-ai'] = 'Data and AI'
guidance = {}
tabs = sheet('Tabs')
for _, row in tabs[tabs.section_heading == 'In each phase'].iterrows():
    for line in text(row.body).split('\n') if False else str(row.body).split('\n'):
        match = re.match(r'^- \*\*(.+?):\*\*\s*(.+)$', line.strip())
        if match:
            guidance.setdefault(match.group(1), {})[slug_to_name[row.tab_id]] = match.group(2).strip()

descriptions = {}
for _, row in tabs[(tabs.panel == 'phases') & (tabs.section_type == 'description')].iterrows():
    descriptions[row.tab_label] = text(str(row.body).strip().split('\n')[-1])

# Hub page content: summary, opening text, sections, per-phase lines and the Register entries each page names.
SKIP_HEADINGS = {'Artefacts', 'Values are being agreed', 'Everything else: to be classified', 'Named honestly', 'Templates and Examples', 'Templates and examples'}
pages_sheet = sheet('Pages')
content_sheet = sheet('Content')
exported_ids = {e['id'] for e in entries}
page_content = {}
for _, page in pages_sheet[pages_sheet.publish == 'yes'].iterrows():
    blocks = content_sheet[content_sheet.page_id == page.page_id]
    blocks = blocks.assign(_o=blocks.order.astype(float)).sort_values('_o')
    info = {'title': text(page.page_name), 'summary': text(page.summary), 'intro': '', 'sections': [], 'inEachPhase': {}, 'refs': []}
    for _, block in blocks.iterrows():
        body = '' if pd.isna(block.body) else str(block.body).strip()
        heading = text(block.heading)
        if pd.notna(block.refs) and block.type == 'artefacts':
            info['refs'] += [ref.strip() for ref in block.refs.split(',') if ref.strip() in exported_ids and ref.strip() not in info['refs']]
        # Site housekeeping notes and lists of artefact titles are not guidance.
        if heading in SKIP_HEADINGS or not body:
            continue
        if block.type == 'artefacts' and (not heading or body in [section['body'] for section in info['sections']]):
            continue
        if block.type not in ('text', 'callout', 'accordion', 'artefacts'):
            continue
        if heading == 'In each phase':
            for line in body.split('\n'):
                match = re.match(r'^- \*\*(.+?):\*\*\s*(.+)$', line.strip())
                if match:
                    info['inEachPhase'][match.group(1)] = match.group(2).strip()
        elif not heading and not info['intro']:
            info['intro'] = body
        elif heading:
            info['sections'].append({'heading': heading, 'body': body})
    if info['intro'] or info['sections']:
        page_content[page.page_id] = info

# Capability tabs: the sections each of the 17 capability tabs holds, as written.
capability_tabs = {}
for _, row in tabs[tabs.panel.str.startswith('capabilities')].iterrows():
    if pd.isna(row.body):
        continue
    capability_tabs.setdefault(slug_to_name[row.tab_id], {})[text(row.section_heading)] = str(row.body).strip()


def records(name, columns, keep=lambda row: True):
    return [{key: ('' if pd.isna(row[col]) else str(row[col]).strip()) for key, col in columns.items()} for _, row in sheet(name).iterrows() if keep(row)]


learning_paths = records('LearningPaths', {'title': 'path', 'link': 'url', 'capability': 'capability', 'level': 'level', 'time': 'time', 'about': 'about', 'who': 'who', 'outcomes': 'outcomes', 'firstStep': 'first_step', 'structure': 'structure', 'owner': 'owner', 'community': 'community'}, lambda row: row.publish == 'Live')
communities = records('Communities', {'name': 'name', 'channel': 'channel', 'link': 'url', 'about': 'about', 'who': 'who', 'meets': 'meets', 'runs': 'runs', 'gets': 'gets'})
faqs = records('FAQ', {'theme': 'theme', 'question': 'question', 'answer': 'answer'})
glossary = records('Glossary', {'term': 'term', 'definition': 'definition', 'alsoKnownAs': 'also_known_as', 'page': 'where_it_lives'})
recordings = records('Recordings', {'title': 'title', 'summary': 'summary', 'link': 'video', 'date': 'date', 'speaker': 'speaker', 'topics': 'topics'}, lambda row: row.publish == 'yes')
for item in recordings:
    item['date'] = item['date'][:10] if re.match(r'^\d{4}-\d{2}-\d{2}', item['date']) else item['date']

out = ROOT / 'src' / 'registerData.js'
out.write_text(
    '// Generated by scripts/export-register.py from the CMS Register workbook. Do not edit by hand.\n'
    f'// {len(entries)} entries: Register rows with Status "Live" and a title, link, type and summary.\n'
    f'export const registerPillars = {json.dumps(PILLARS, ensure_ascii=False, indent=2)};\n\n'
    f'export const registerTopics = {json.dumps(lists["practice"].dropna().tolist(), ensure_ascii=False)};\n\n'
    f'export const phaseDescriptions = {json.dumps(descriptions, ensure_ascii=False, indent=2)};\n\n'
    f'export const phaseGuidance = {json.dumps(guidance, ensure_ascii=False, indent=2)};\n\n'
    f'export const pageContent = {json.dumps(page_content, ensure_ascii=False, indent=1)};\n\n'
    f'export const capabilityTabs = {json.dumps(capability_tabs, ensure_ascii=False, indent=1)};\n\n'
    f'export const learningPaths = {json.dumps(learning_paths, ensure_ascii=False, indent=1)};\n\n'
    f'export const communities = {json.dumps(communities, ensure_ascii=False, indent=1)};\n\n'
    f'export const faqs = {json.dumps(faqs, ensure_ascii=False, indent=1)};\n\n'
    f'export const glossary = {json.dumps(glossary, ensure_ascii=False, indent=1)};\n\n'
    f'export const recordings = {json.dumps(recordings, ensure_ascii=False, indent=1)};\n\n'
    'export const registerEntries = [\n' + ''.join('  ' + json.dumps(e, ensure_ascii=False) + ',\n' for e in entries) + '];\n',
    encoding='utf-8')

# ---- Markdown summary ----
L = ['# CMS Register workbook: summary', '',
     'Source: `source-google-site/playbook-cms-register.xlsx`. Generated by `scripts/export-register.py`.', '',
     '## Worksheet tabs', '', '| Tab | Visible | Rows | Columns | What it holds |', '|---|---|---|---|---|']
ABOUT = {
    'Settings': 'Site settings: addresses, colours, fonts, list sizes and which Register statuses are shown.',
    'Import log': 'Log of bulk imports into the Register.',
    'Import rows': 'Raw imported rows, one JSON value per row.',
    'Import files': 'The source sheets the Register was imported from.',
    'Recordings': 'Recorded sessions for the Recordings page, with transcripts and notes.',
    'Navigation plan': 'Previous, next and child links for each page.',
    'LearningPaths': 'Learning paths for the Learning paths page.',
    'Communities': 'Communities of practice, with channels and meeting rhythm.',
    'Pages': 'Every page in the site: hub, parent, address and summary.',
    'Content': 'Page content blocks: text, callouts, accordions and artefact lists, by page.',
    'Components': 'Reusable page components such as card groups and panels.',
    'Glossary': 'Glossary terms and definitions.',
    'FAQ': 'Frequently asked questions and answers.',
    'Accordions': 'Accordion items used by the feature showcase.',
    'Cards': 'Card groups, including the home page tasks and hubs.',
    'Tabs': 'Tabbed panels: the seven phase tabs and the 17 capability tabs.',
    'Register': 'The artefact Register: every runbook, template, example, guide and reference.',
    'Lists': 'Allowed values for Register columns.',
    'Capabilities': 'The 17 capabilities and the four groups they belong to.',
    'Sitemap v3 tree': 'The planned site structure, with the sections on each page.',
}
for name in book:
    d = sheet(name)
    cols = ', '.join(str(c) for c in d.columns)
    L.append(f'| {name} | {"No" if name in hidden else "Yes"} | {len(d)} | {cols} | {ABOUT.get(name, "")} |')

L += ['', '## The Register', '',
      f'- Rows in the Register tab: {len(reg)}',
      f'- Rows with Status "Live": {len(live)}',
      f'- Live rows with a title, link, type and summary, which is what the legacy site shows: **{len(shown)}**',
      f'- Live rows hidden for a missing summary or other required column: {len(live) - len(shown)}',
      '', '### By status', '', '| Status | Rows |', '|---|---|']
for k, v in reg.Status.fillna('(blank)').value_counts().items():
    L.append(f'| {k} | {v} |')


def table(title, counter, head):
    rows = ['', f'### {title}', '', f'| {head} | Entries |', '|---|---|']
    return rows + [f'| {k} | {v} |' for k, v in counter]


L += ['', f'The tables below count the {len(shown)} entries exported to the app. An entry with more than one value is counted once under each.']
L += table('By type', Counter(t for e in entries for t in e['types']).most_common(), 'Type')
L += table('By format', Counter(e['format'] or '(blank)' for e in entries).most_common(), 'Format')
phase_counter = Counter(p for e in entries for p in e['phases'])
L += table('By phase', [(p, phase_counter[p]) for p in PHASES + ['Any']], 'Phase')
L += ['', '### By capability', '', '| Group | Capability | Entries |', '|---|---|---|']
cap_counter = Counter(c for e in entries for c in e['practices'])
for pillar, names in PILLARS.items():
    for name in names:
        L.append(f'| {pillar} | {name} | {cap_counter[name]} |')
topic_counter = Counter(t for e in entries for t in e['topics'])
L += table('By Playbook page (the Register "Practice" column)', topic_counter.most_common() + [('(blank)', sum(1 for e in entries if not e['topics']))], 'Page')

L += ['', '### Runbooks, templates and worked examples by phase', '',
      '| Phase | Runbooks | Templates | Worked examples | Other types | All entries |', '|---|---|---|---|---|---|']
for p in PHASES:
    sub = [e for e in entries if p in e['phases']]
    r = sum('Runbook' in e['types'] for e in sub); t = sum('Template' in e['types'] for e in sub); w = sum('Worked example' in e['types'] for e in sub)
    core = sum(bool({'Runbook', 'Template', 'Worked example'} & set(e['types'])) for e in sub)
    L.append(f'| {p} | {r} | {t} | {w} | {len(sub) - core} | {len(sub)} |')

clients = Counter(e['client'] for e in entries if e['client'])
L += ['', '### Client material', '',
      f'- Entries naming a client: {sum(clients.values())}, across {len(clients)} client names as written',
      f'- Entries marked De-branded "No": {sum(e["deBranded"] == "No" for e in entries)}',
      f'- Entries marked De-branded "Yes": {sum(e["deBranded"] == "Yes" for e in entries)}',
      '', '## Phase descriptions (Tabs)', '']
for p in PHASES:
    L.append(f'- **{p}:** {descriptions.get(p) or "To be introduced"}')
L += ['', '## What each capability does in each phase (Tabs)', '',
      f'The 17 capability tabs each hold an "In each phase" section. It covers {", ".join(guidance)} and has no Advisory line.', '']
content = sheet('Content')
content['chars'] = content.body.fillna('').str.len()
L += ['## Hub content (Content)', '', '| Page | Blocks | Characters of body text |', '|---|---|---|']
for page, g in content.groupby('page_id', sort=False):
    L.append(f'| {page} | {len(g)} | {int(g.chars.sum())} |')
L += ['', '## Data quality notes', '']
titles = Counter(e['title'] for e in entries)
L += [f'- {sum(1 for v in titles.values() if v > 1)} titles appear more than once among the exported entries.',
      f'- {sum(1 for e in entries if not e["link"].startswith("https://"))} exported entries have a link that is not `https://`. The app shows these without a link.',
      f'- {sum(1 for e in entries if not e["topics"])} exported entries have no Playbook page in the "Practice" column.',
      f'- {int((reg.Owner == "Add a named owner").sum())} Register rows have the placeholder owner "Add a named owner".',
      f'- {int(reg.Status.isna().sum())} Register rows have no status, phase or capability.',
      '- Client names are written inconsistently, for example "MoJ" and "Ministry of Justice". They are exported as written.']
(ROOT / 'source-google-site' / 'cleaned-md' / 'cms-register-summary.md').write_text('\n'.join(L) + '\n', encoding='utf-8')
print(len(entries), 'entries;', {k: len(v) for k, v in guidance.items()}, descriptions.keys())
print('no practices:', sum(1 for e in entries if not e['practices']), 'unknown types:', Counter(t for e in entries for t in e['types']))
