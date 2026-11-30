import React, { useCallback, useEffect, useRef, useState } from 'react';
import { chapters, checkDestination, destinations, filterItems, hubs, tasks } from './content.js';
import { pages, resolveRoute } from './routes.js';
import Navigation from './Navigation.jsx';
import ResourcePage from './ResourcePage.jsx';
import ToolIcons from './ToolIcons.jsx';
import TaskArtwork from './TaskArtwork.jsx';
import MountainMark from './MountainMark.jsx';
import WelcomeIntro, { shouldPlayIntro } from './WelcomeIntro.jsx';
import { chapterBodies } from './chapterContent.js';
import { markdownSearchText } from './markdownParser.js';

const chapterSearchContent = Object.fromEntries(
  Object.entries(chapterBodies).map(([id, body]) => [id, markdownSearchText(body)])
);

function Icon({ name, className = '' }) {
  const paths = {
    search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    external: <><path d="M14 4h6v6M20 4l-9 9M10 4H4v16h16v-6" /></>,
  };
  return <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Destination({ id, children, className = '' }) {
  const page = pages.find(item => item.id === id);
  if (page) return <a className={`destination ${className}`} href={`#${page.path}`}>{children}</a>;
  const { href, error } = checkDestination(destinations[id]);
  if (!href) {
    return <span className={`destination unavailable ${className}`} role="link" aria-disabled="true">
      {children}<span className="link-status">{error}</span>
    </span>;
  }
  return <a className={`destination ${className}`} href={href} target="_blank" rel="noopener noreferrer">
    {children}<Icon name="external" className="external-icon" /><span className="sr-only"> (opens in a new tab)</span>
  </a>;
}

function SectionLink({ target, className, children }) {
  function navigate(event) {
    // srcdoc resolves ordinary hash links against the embedding page's URL.
    event.preventDefault();
    const section = event.currentTarget.ownerDocument.getElementById(target);
    if (!section) throw new Error(`Missing homepage section: ${target}`);
    section.focus({ preventScroll: true });
    section.scrollIntoView({ block: 'start' });
  }
  return <a href={`#${target}`} className={className} onClick={navigate}>{children}</a>;
}

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash);
  const [query, setQuery] = useState('');
  const hasNavigated = useRef(false);
  const route = resolveRoute(hash);
  const [introVisible, setIntroVisible] = useState(() => route.kind === 'home' && shouldPlayIntro());
  const completeIntro = useCallback(() => {
    setIntroVisible(false);
    window.requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      document.getElementById('welcome-heading')?.focus({ preventScroll: true });
    });
  }, []);
  const searchRef = useRef(null);
  const searching = Boolean(query.trim());
  const visibleTasks = filterItems(tasks, query);
  const visibleHubs = filterItems(hubs, query);
  const visibleChapters = searching ? filterItems(chapters, query, chapterSearchContent) : [];
  const resultCount = visibleTasks.length + visibleHubs.length + visibleChapters.length;
  const pageTitle = route.kind === 'home' ? 'Home' : route.kind === 'page' ? route.page.title : 'Page not found';

  useEffect(() => {
    function updateRoute() {
      setHash(window.location.hash);
      setIntroVisible(false);
    }
    window.addEventListener('hashchange', updateRoute);
    return () => window.removeEventListener('hashchange', updateRoute);
  }, []);

  useEffect(() => {
    document.title = `${pageTitle} | Client Delivery Playbook`;
    if (hasNavigated.current) {
      document.getElementById(route.kind === 'home' ? 'welcome-heading' : 'page-heading')?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
    hasNavigated.current = true;
  }, [hash, pageTitle, route.kind]);

  function clearSearch() {
    setQuery('');
    searchRef.current?.focus();
  }

  return <>
    {introVisible && <WelcomeIntro onComplete={completeIntro} />}
    <div inert={introVisible}>
    <SectionLink target="main" className="skip-link">Skip to main content</SectionLink>
    <div className="page">
      <Navigation path={route.path}>
          <MountainMark />
          <div><p className="brand-title">Made Tech</p><p className="brand-subtitle">Client Delivery Playbook</p></div>
      </Navigation>

      <main id="main" tabIndex="-1">
        {route.kind === 'home' ? <>
        <section className="hero" aria-labelledby="welcome-heading">
          <div className="hero-layout page-width">
            <div className="hero-content">
              <p className="hero-kicker"><MountainMark large /><span>Made Tech / Client delivery</span></p>
              <h1 id="welcome-heading" tabIndex="-1"><span className="sr-only">Welcome to the </span>Client Delivery<br /><span className="playbook-word">Playbook.</span></h1>
              <p className="hero-description">This system of playbooks is provided to support multidisciplinary teams delivering digital services in government, across the full lifecycle of an engagement.</p>
              <div className="hero-actions flex flex-wrap items-center justify-center gap-4">
                <SectionLink className="primary-action" target="resources">Explore the hubs <Icon name="arrow" /></SectionLink>
                <SectionLink className="inline-action" target="quick-links">I know what I need <Icon name="arrow" /></SectionLink>
              </div>
            </div>
            <ToolIcons />
            <div className="hero-search">
              <div className="search-area" role="search" aria-label="Search homepage resources">
                <div className="search-field">
                  <Icon name="search" />
                  <input id="playbook-search" type="search" ref={searchRef} value={query}
                    onChange={event => setQuery(event.target.value)}
                    onKeyDown={event => { if (event.key === 'Escape') clearSearch(); }}
                    placeholder="Search the Playbook" aria-label="Search the Playbook"
                    aria-describedby="search-help" autoComplete="off" />
                  {query && <button type="button" className="clear-button" onClick={clearSearch}>Clear<span className="sr-only"> search</span></button>}
                </div>
                <p id="search-help">Search {hubs.length + chapters.length + tasks.length} hubs, chapters and guides, including available chapter text. Templates are not searched yet.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="search-results page-width" role="status" aria-live="polite" aria-atomic="true">
          {searching ? `${resultCount} ${resultCount === 1 ? 'result' : 'results'} for “${query.trim()}”` : ''}
        </div>
        {searching && resultCount === 0 && <div className="empty-state page-width">
          <h2>No matching resources</h2>
          <p>Try another word, such as “project”, “template” or “delivery”.</p>
          <button className="text-button" type="button" onClick={clearSearch}>Clear search and show all resources</button>
        </div>}

        {visibleChapters.length > 0 && <section className="chapter-results page-width" aria-labelledby="chapter-results-heading">
          <h2 id="chapter-results-heading">Chapters</h2>
          <ul>{visibleChapters.map(chapter => <li key={chapter.id}>
            <h3><Destination id={chapter.id}>{chapter.title}</Destination></h3>
            <p>{hubs.find(hub => hub.id === chapter.hubId).title}: {chapter.description}</p>
          </li>)}</ul>
        </section>}

        <section id="quick-links" className="task-section" aria-labelledby="quick-heading" tabIndex="-1">
          <div className="page-width">
          <div className="section-heading">
            <div><p className="section-label">01 / Quick links</p><h2 id="quick-heading">I want to...</h2></div>
            <p>Choose a task to find the guidance.</p>
          </div>
          <div className="task-directory">
            {visibleTasks.map(task => <article key={task.id} className="task-card">
              <div className={`task-visual task-visual-${task.id}`} aria-hidden="true">
                <TaskArtwork id={task.id} />
                <span className="task-preview-label">Made Tech / Delivery guide</span>
              </div>
              <div className="task-caption">
                <span className="task-number" aria-hidden="true">{String(tasks.indexOf(task) + 1).padStart(2, '0')}</span>
                <div><h3><Destination id={task.id}>{task.title}</Destination></h3><p>{task.description}</p></div>
                <Icon name="arrow" className="row-arrow" />
              </div>
            </article>)}
          </div>
          {searching && visibleTasks.length === 0 && resultCount > 0 && <p className="section-empty">No quick links match your search.</p>}
          </div>
        </section>

        <section id="resources" className="resource-section" aria-labelledby="resource-heading" tabIndex="-1">
          <div className="page-width">
          <div className="section-heading">
            <div><p className="section-label">02 / Resource categories</p><h2 id="resource-heading">Start with a hub<span className="green-dot">.</span></h2></div>
            <p>Guidance for every stage<br />of an engagement.</p>
          </div>
          <div className="hub-directory">
            {visibleHubs.map(hub => <article key={hub.id} className={`hub-row${hub.id === 'universal' ? ' hub-featured' : ''}`}>
              <div className="hub-heading"><span className="hub-number" aria-hidden="true">{String(hubs.indexOf(hub) + 1).padStart(2, '0')}</span><h3><Destination id={hub.id}>{hub.title}</Destination></h3></div>
              <p>{hub.description}</p>
              <Icon name="arrow" className="row-arrow" />
            </article>)}
          </div>
          {searching && visibleHubs.length === 0 && resultCount > 0 && <p className="section-empty">No resource hubs match your search.</p>}
          </div>
        </section>

        <section id="announcements" className="announcement-section page-width" aria-labelledby="announcement-heading" tabIndex="-1">
          <div className="announcement-heading"><p className="section-label">03 / Announcements</p><h2 id="announcement-heading">What's new</h2></div>
          <article className="announcement">
            <p className="announcement-tag">Playbook update</p>
            <h3>This is the new Delivery Playbook.</h3>
            <p>Something missing or broken? Tell us</p>
            <Destination id="feedback" className="feedback-link">Feedback <Icon name="arrow" /></Destination>
          </article>
        </section>
        </> : route.kind === 'page' ? <ResourcePage page={route.page} /> : <section className="not-found page-width">
          <p className="page-type">Page not found</p>
          <h1 id="page-heading" tabIndex="-1">We couldn't find that page.</h1>
          <p>Check the address or use the navigation to find a playbook or guide.</p>
          <a className="primary-action" href="#/">Back to Home <Icon name="arrow" /></a>
        </section>}
      </main>

      <footer className="page-width">
        <aside className="draft-notice" aria-label="Site status">
          <strong>Site in progress.</strong> All chapters and reference pages are approved. The eight quick guides are drafts for review. GOV.UK links are still to be checked online before launch.
        </aside>
        <div className="footer-navigation flex flex-wrap items-center justify-between gap-6">
          <div className="footer-location"><MountainMark /><p>You are here: <strong>{pageTitle}</strong></p></div>
          {route.kind === 'home' ? <Destination id="universal" className="next-link">Next: The Universal Playbook <Icon name="arrow" /></Destination> : <a className="next-link" href="#/">Back to Home <Icon name="arrow" /></a>}
        </div>
        {route.kind === 'home' && <button className="text-button replay-intro" type="button" onClick={() => setIntroVisible(true)}>Replay welcome</button>}
      </footer>
    </div>
    </div>
  </>;
}

