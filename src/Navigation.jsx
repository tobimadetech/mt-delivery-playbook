import { useEffect, useRef, useState } from 'react';
import { hubs, tasks } from './content.js';

export default function Navigation({ path, children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [playbooksOpen, setPlaybooksOpen] = useState(false);
  const [guidesOpen, setGuidesOpen] = useState(false);
  const headerRef = useRef(null);
  const playbooksRef = useRef(null);
  const guidesRef = useRef(null);
  const mobileRef = useRef(null);

  function closeMenus() {
    setMobileOpen(false);
    setPlaybooksOpen(false);
    setGuidesOpen(false);
  }

  useEffect(() => {
    function dismissOutside(event) {
      if (!headerRef.current?.contains(event.target)) {
        setMobileOpen(false);
        setPlaybooksOpen(false);
        setGuidesOpen(false);
      }
    }
    document.addEventListener('pointerdown', dismissOutside);
    return () => document.removeEventListener('pointerdown', dismissOutside);
  }, []);

  function handleEscape(event) {
    if (event.key !== 'Escape') return;
    if (playbooksOpen || guidesOpen) {
      setPlaybooksOpen(false);
      setGuidesOpen(false);
      (playbooksOpen ? playbooksRef : guidesRef).current?.focus();
    } else if (mobileOpen) {
      setMobileOpen(false);
      mobileRef.current?.focus();
    }
  }

  return <header ref={headerRef} className="site-header" onKeyDown={handleEscape}>
    <a className="brand-lockup" href="#/" aria-label="Made Tech Client Delivery Playbook home" onClick={closeMenus}>{children}</a>
    <button ref={mobileRef} className="mobile-nav-toggle" type="button" aria-expanded={mobileOpen} aria-controls="primary-navigation"
      onClick={() => { setMobileOpen(open => !open); setPlaybooksOpen(false); setGuidesOpen(false); }}>
      {mobileOpen ? 'Close menu' : 'Menu'} <span aria-hidden="true">{mobileOpen ? '-' : '+'}</span>
    </button>
    <nav id="primary-navigation" aria-label="Main navigation" className={`primary-nav${mobileOpen ? ' is-open' : ''}`}
      onClick={event => { if (event.target.closest('a')) closeMenus(); }}>
      <a className="section-link" href="#/" aria-current={path === '/' ? 'page' : undefined}>Home</a>
      <div className="playbooks-dropdown" onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPlaybooksOpen(false);
      }}>
        <button ref={playbooksRef} className={`section-link playbooks-toggle${path.startsWith('/playbooks/') ? ' is-current' : ''}`}
          type="button" aria-expanded={playbooksOpen} aria-controls="playbooks-navigation"
          onClick={() => { setPlaybooksOpen(open => !open); setGuidesOpen(false); }}>
          Playbooks <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" aria-hidden="true"><path d="m2 8 4-4 4 4" /></svg>
        </button>
        <ul id="playbooks-navigation" className="playbooks-menu" hidden={!playbooksOpen}>
          {hubs.map(hub => <li key={hub.id}><a href={`#${hub.path}`} aria-current={path === hub.path ? 'page' : undefined}>
            <span>{hub.title}</span><small>{hub.tag}</small>
          </a></li>)}
        </ul>
      </div>
      <div className="playbooks-dropdown" onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setGuidesOpen(false);
      }}>
        <button ref={guidesRef} className={`section-link playbooks-toggle${path.startsWith('/guides/') ? ' is-current' : ''}`}
          type="button" aria-expanded={guidesOpen} aria-controls="guides-navigation"
          onClick={() => { setGuidesOpen(open => !open); setPlaybooksOpen(false); }}>
          Quick guides <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" aria-hidden="true"><path d="m2 8 4-4 4 4" /></svg>
        </button>
        <ul id="guides-navigation" className="playbooks-menu" hidden={!guidesOpen}>
          {tasks.map(task => <li key={task.id}><a href={`#${task.path}`} aria-current={path === task.path ? 'page' : undefined}>
            <span>{task.title}</span><small>{task.description}</small>
          </a></li>)}
        </ul>
      </div>
      <a className="section-link" href="#/playbooks/templates-and-examples" aria-current={path === '/playbooks/templates-and-examples' ? 'page' : undefined}>Templates</a>
      <a className="section-link" href="#/playbooks/learning-and-community" aria-current={path === '/playbooks/learning-and-community' ? 'page' : undefined}>Learning &amp; Community</a>
    </nav>
  </header>;
}
