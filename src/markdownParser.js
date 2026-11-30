// A small Markdown parser for playbook chapters. It covers what chapters use:
// headings, paragraphs, bulleted, numbered and checklist items, tables,
// block quotes, rules, and inline bold, italic, code and links.
// It returns plain data so it can be tested without a browser.

export function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

// Only local routes and absolute HTTPS links are rendered as links.
export function safeHref(href) {
  const value = href.trim();
  if (value.startsWith('#/')) return value;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

const inlinePattern = /(`[^`]+`)|\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+(?:\*(?!\*)[^*]+)*)\*\*|\*([^*]+)\*/;

export function parseInline(text) {
  const tokens = [];
  let rest = text;
  while (rest) {
    const match = inlinePattern.exec(rest);
    if (!match) { tokens.push({ type: 'text', text: rest }); break; }
    if (match.index > 0) tokens.push({ type: 'text', text: rest.slice(0, match.index) });
    if (match[1]) tokens.push({ type: 'code', text: match[1].slice(1, -1) });
    else if (match[2]) {
      const href = safeHref(match[3]);
      tokens.push(href ? { type: 'link', href, children: parseInline(match[2]) } : { type: 'text', text: match[2] });
    } else if (match[4]) tokens.push({ type: 'strong', children: parseInline(match[4]) });
    else tokens.push({ type: 'em', children: parseInline(match[5]) });
    rest = rest.slice(match.index + match[0].length);
  }
  return tokens;
}

export function plainText(text) {
  return parseInline(text).map(token => token.children ? token.children.map(child => child.text ?? '').join('') : token.text).join('');
}

function splitRow(line) {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => cell.trim());
}

const listItem = /^(\s*)([-*]|\d+\.)\s+(.*)$/;

export function parseBlocks(markdown) {
  const lines = markdown.replace(/\r\n?/g, '\n').replace(/<!--[\s\S]*?-->/g, '').split('\n');
  const blocks = [];
  const usedIds = new Map();
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) { index += 1; continue; }

    const heading = /^(#{1,4})\s+(.*)$/.exec(line);
    if (heading) {
      const text = heading[2].trim();
      const base = slugify(plainText(text)) || 'section';
      const count = usedIds.get(base) ?? 0;
      usedIds.set(base, count + 1);
      blocks.push({ type: 'heading', level: heading[1].length, text, id: count ? `${base}-${count + 1}` : base });
      index += 1;
      continue;
    }

    if (/^(-{3,}|\*{3,})\s*$/.test(line)) { blocks.push({ type: 'rule' }); index += 1; continue; }

    if (line.trim().startsWith('|') && /^\s*\|?[\s:|-]+\|?\s*$/.test(lines[index + 1] ?? '') && (lines[index + 1] ?? '').includes('-')) {
      const header = splitRow(line);
      const rows = [];
      index += 2;
      while (index < lines.length && lines[index].trim().startsWith('|')) { rows.push(splitRow(lines[index])); index += 1; }
      blocks.push({ type: 'table', header, rows });
      continue;
    }

    if (line.startsWith('>')) {
      const quote = [];
      while (index < lines.length && lines[index].startsWith('>')) { quote.push(lines[index].replace(/^>\s?/, '')); index += 1; }
      blocks.push({ type: 'quote', text: quote.join(' ').trim() });
      continue;
    }

    const first = listItem.exec(line);
    if (first) {
      const ordered = /\d/.test(first[2]);
      const items = [];
      while (index < lines.length) {
        const item = listItem.exec(lines[index]);
        if (item && /\d/.test(item[2]) === ordered) {
          const task = /^\[( |x|X)\]\s+(.*)$/.exec(item[3]);
          items.push(task ? { text: task[2], checked: task[1] !== ' ', task: true } : { text: item[3] });
        } else if (items.length && /^\s{2,}\S/.test(lines[index])) {
          items[items.length - 1].text += ` ${lines[index].trim()}`;
        } else break;
        index += 1;
      }
      blocks.push({ type: 'list', ordered, items, start: ordered ? Number.parseInt(first[2], 10) : undefined });
      continue;
    }

    const paragraph = [];
    while (index < lines.length && lines[index].trim() && !/^(#{1,4}\s|>|\s*\|)/.test(lines[index]) && !listItem.test(lines[index])) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    blocks.push({ type: 'paragraph', text: paragraph.join(' ') });
  }
  return blocks;
}

export function markdownSearchText(markdown) {
  return parseBlocks(markdown).flatMap(block => {
    if (block.type === 'list') return block.items.map(item => plainText(item.text));
    if (block.type === 'table') return [block.header, ...block.rows].flat().map(plainText);
    return block.text ? [plainText(block.text)] : [];
  }).join(' ');
}
