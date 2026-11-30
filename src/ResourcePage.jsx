import { hubs, phases, tasks } from './content.js';
import { pages } from './routes.js';
import { artefacts, filterArtefacts } from './artefacts.js';
import { parseBlocks, plainText } from './markdownParser.js';
import { chapterBodies, guideBodies } from './chapterContent.js';
import Markdown from './Markdown.jsx';
import ArtefactLibrary from './ArtefactLibrary.jsx';

function Pending() {
  return <section className="content-pending" aria-labelledby="pending-heading">
    <p className="section-label">Content to follow</p>
    <h2 id="pending-heading">This page is ready for its content.</h2>
    <p>Detailed guidance, resources and links are not available here yet.</p>
  </section>;
}

function Sidebar({ page, hub }) {
  const isChapter = page.kind === 'chapter';
  const siblings = isChapter ? hub.children : page.kind === 'hub' ? hubs : tasks;
  const group = isChapter ? 'In this playbook' : page.kind === 'hub' ? 'Playbooks' : 'Quick guides';

  return <aside className="resource-sidebar">
    <nav className={`resource-navigation${isChapter ? ' is-chapters' : ''}`} aria-label={isChapter ? hub.title : group}>
      {isChapter
        ? <a className="sidebar-home" href={`#${hub.path}`}>{hub.title} <span aria-hidden="true">&larr;</span></a>
        : <a className="sidebar-home" href="#/">Home <span aria-hidden="true">&larr;</span></a>}
      <p className="sidebar-group">{group}</p>
      <ul>{siblings.map((item, index) => <li key={item.id}>
        <a href={`#${item.path}`} aria-current={page.id === item.id ? 'page' : undefined}>
          <span className="sidebar-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <span>{item.title}</span>
          <span className="sidebar-current" aria-hidden="true">&rarr;</span>
        </a>
        {page.kind === 'hub' && page.id === item.id && <ul className="sidebar-children" aria-label={`${item.title} chapters`}>
          {item.children.map(chapter => <li key={chapter.id}><a href={`#${chapter.path}`}>{chapter.title}</a></li>)}
        </ul>}
      </li>)}</ul>
    </nav>
  </aside>;
}

function ChapterList({ hub }) {
  return <section className="chapter-list-section" aria-labelledby="chapters-heading">
    <h2 id="chapters-heading">In this playbook</h2>
    {hub.children.some(chapter => !chapter.legacy && !chapterBodies[chapter.id] && !chapter.libraryType) && <p className="draft-summary">Draft summaries are included for review where the original guidance is unavailable.</p>}
    {hub.id === 'phases' && <ol className="lifecycle" aria-label="The seven-phase lifecycle">
      {phases.map((phase, index) => <li key={phase}><span aria-hidden="true">{index + 1}</span>{phase}</li>)}
    </ol>}
    <ol className="chapter-list">
      {hub.children.map((chapter, index) => <li key={chapter.id}>
        <span className="chapter-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        <div>
          <h3><a href={`#${chapter.path}`}>{chapter.title}</a></h3>
          <p>{chapter.description}</p>
        </div>
        <span className={`chapter-status${chapterBodies[chapter.id] ? ' is-written' : ''}`}>{chapterBodies[chapter.id] ? 'Full chapter' : chapter.libraryType ? 'Library view' : chapter.legacy ? 'Summary only' : 'Draft summary'}</span>
      </li>)}
    </ol>
  </section>;
}

function OnThisPage({ source, hasLibrary }) {
  const parts = parseBlocks(source).filter(block => block.type === 'heading' && block.level === 2);
  function jump(event, id) {
    // Routes use the URL hash, so in-page links scroll instead of changing it.
    event.preventDefault();
    const target = document.getElementById(id);
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: 'start' });
  }
  return <nav className="on-this-page" aria-labelledby="contents-heading">
    <h2 id="contents-heading">On this page</h2>
    <ol>
      {parts.map(part => <li key={part.id}><a href={`#${part.id}`} onClick={event => jump(event, part.id)}>{plainText(part.text)}</a></li>)}
      {hasLibrary && <li><a href="#library-heading" onClick={event => jump(event, 'library-heading')}>Filter artefacts and templates</a></li>}
    </ol>
  </nav>;
}

export default function ResourcePage({ page }) {
  const hub = page.kind === 'chapter' ? hubs.find(item => item.id === page.hubId) : null;
  const group = page.kind === 'guide' ? 'Quick guides' : 'Playbooks';
  const body = chapterBodies[page.id];
  // Chapters outside the phases and capability groups list the templates and Register entries tagged to them.
  const hasTopicLibrary = Boolean(body) && !page.phase && !page.capability && filterArtefacts(artefacts, { topic: page.title }).length > 0;
  const related = page.related ? pages.find(item => item.path === page.related) : null;
  const pageType = page.kind === 'hub' ? 'Resource hub' : page.kind === 'guide' ? 'Delivery guide'
    : page.phase ? `Phase ${phases.indexOf(page.phase) + 1} of ${phases.length}` : 'Chapter';

  return <div className="resource-page page-width">
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li><a href="#/">Home</a></li>
        <li>{group}</li>
        {hub && <li><a href={`#${hub.path}`}>{hub.title}</a></li>}
        <li aria-current="page">{page.title}</li>
      </ol>
    </nav>
    <div className="resource-page-layout">
      <Sidebar page={page} hub={hub} />
      <article className="resource-content">
        <p className="page-type">{pageType}</p>
        <h1 id="page-heading" tabIndex="-1">{page.title}</h1>
        {!(body && body.includes(page.description)) && <p className="resource-introduction">{page.description}</p>}
        {page.kind === 'chapter' && !page.legacy && !body && !page.libraryType && <p className="draft-summary">Draft summary for review; detailed guidance is not available here yet.</p>}

        {page.kind === 'hub' && <ChapterList hub={page} />}
        {page.kind === 'hub' && page.id === 'templates' && <ArtefactLibrary heading="The library" />}
        {page.libraryType && <ArtefactLibrary type={page.libraryType} heading={page.title} />}

        {body && <>
          <OnThisPage source={body} hasLibrary={Boolean(page.phase || page.capability || hasTopicLibrary)} />
          <div className="chapter-body"><Markdown source={body} skipTitle /></div>
          {page.phase && <ArtefactLibrary phase={page.phase} heading={`${page.phase} artefacts by capability`} />}
          {page.capability && <ArtefactLibrary pillar={page.capability} heading={`${page.capability} artefacts by practice`} />}
          {hasTopicLibrary && <ArtefactLibrary topic={page.title} heading="Templates and Register entries for this page" />}
        </>}

        {page.kind === 'chapter' && !body && !page.libraryType && <>
          <Pending />
          {page.phase && filterArtefacts(artefacts, { phase: page.phase }).length > 0 && <ArtefactLibrary phase={page.phase} heading={`${page.phase} artefacts by capability`} />}
        </>}

        {page.kind === 'guide' && <>
          {guideBodies[page.id]
            ? <div className="chapter-body guide-body"><Markdown source={guideBodies[page.id]} skipTitle /></div>
            : <Pending />}
          {related && <p className="related-chapter">Full guidance: <a href={`#${related.path}`}>{related.title}</a>.</p>}
        </>}

        <a className="back-home" href={hub ? `#${hub.path}` : '#/'}>{hub ? `Back to ${hub.title}` : 'Back to Home'} <span aria-hidden="true">&rarr;</span></a>
      </article>
    </div>
  </div>;
}
