import { parseBlocks, parseInline } from './markdownParser.js';

function Inline({ text }) {
  return renderTokens(parseInline(text));
}

function renderTokens(tokens) {
  return tokens.map((token, index) => {
    if (token.type === 'code') return <code key={index}>{token.text}</code>;
    if (token.type === 'strong') return <strong key={index}>{renderTokens(token.children)}</strong>;
    if (token.type === 'em') return <em key={index}>{renderTokens(token.children)}</em>;
    if (token.type === 'link') {
      if (token.href.startsWith('#/')) return <a key={index} href={token.href}>{renderTokens(token.children)}</a>;
      return <a key={index} href={token.href} target="_blank" rel="noopener noreferrer">
        {renderTokens(token.children)}<span className="sr-only"> (opens in a new tab)</span>
      </a>;
    }
    return token.text;
  });
}

// `headingOffset` shifts heading levels so a chapter's "## Part" sits under the page's h1.
export default function Markdown({ source, skipTitle = false, headingOffset = 0, idPrefix = '' }) {
  let blocks = parseBlocks(source);
  if (skipTitle && blocks[0]?.type === 'heading' && blocks[0].level === 1) blocks = blocks.slice(1);

  return blocks.map((block, index) => {
    if (block.type === 'heading') {
      const Tag = `h${Math.min(6, block.level + headingOffset)}`;
      return <Tag key={index} id={`${idPrefix}${block.id}`} tabIndex="-1"><Inline text={block.text} /></Tag>;
    }
    if (block.type === 'paragraph') return <p key={index}><Inline text={block.text} /></p>;
    if (block.type === 'quote') return <blockquote key={index}><p><Inline text={block.text} /></p></blockquote>;
    if (block.type === 'rule') return <hr key={index} />;
    if (block.type === 'list') {
      const Tag = block.ordered ? 'ol' : 'ul';
      const isChecklist = block.items.every(item => item.task);
      return <Tag key={index} className={isChecklist ? 'checklist' : undefined} start={block.ordered && block.start > 1 ? block.start : undefined}>
        {block.items.map((item, itemIndex) => <li key={itemIndex}>
          {item.task && <span className="checkbox" aria-hidden="true">{item.checked ? '☑' : '☐'}</span>}
          <span><Inline text={item.text} /></span>
        </li>)}
      </Tag>;
    }
    if (block.type === 'table') {
      return <div key={index} className="table-scroll" role="region" aria-label="Table" tabIndex="0">
        <table>
          <thead><tr>{block.header.map((cell, cellIndex) => <th key={cellIndex} scope="col"><Inline text={cell} /></th>)}</tr></thead>
          <tbody>{block.rows.map((row, rowIndex) => <tr key={rowIndex}>
            {row.map((cell, cellIndex) => cellIndex === 0
              ? <th key={cellIndex} scope="row"><Inline text={cell} /></th>
              : <td key={cellIndex}><Inline text={cell} /></td>)}
          </tr>)}</tbody>
        </table>
      </div>;
    }
    return null;
  });
}
