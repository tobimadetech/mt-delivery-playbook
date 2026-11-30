import { useState } from 'react';
import { capabilities, chapters, phases } from './content.js';
import { artefacts, artefactTypes, filterArtefacts } from './artefacts.js';
import { practices, registerCount } from './register.js';
import { assetBodies } from './chapterContent.js';

const pageSize = 15;

function FilterGroup({ label, options, value, onChange, labelFor = option => option }) {
  return <div className="filter-group" role="group" aria-label={label}>
    <p className="filter-label">{label}</p>
    <div className="filter-options">
      {['', ...options].map(option => <button key={option || 'all'} type="button" className="filter-chip"
        aria-pressed={value === option} onClick={() => onChange(option)}>{option ? labelFor(option) : 'All'}</button>)}
    </div>
  </div>;
}

// A searchable, filterable list of Register entries and Playbook working templates.
// Pass `phase`, `type` or `topic` to lock the list to one phase, artefact type or Playbook page.
export default function ArtefactLibrary({ phase = '', type = '', topic = '', pillar = '', headingLevel = 2, heading = 'Runbooks, templates and worked examples' }) {
  const [capability, setCapability] = useState('');
  const [practice, setPractice] = useState('');
  const [chosenType, setChosenType] = useState('');
  const [chosenPhase, setChosenPhase] = useState('');
  const [query, setQuery] = useState('');
  const [shown, setShown] = useState(pageSize);
  const Heading = `h${headingLevel}`;
  const scope = filterArtefacts(artefacts, { phase, type, topic, capability: pillar });
  const visible = filterArtefacts(scope, { capability, practice, type: chosenType, phase: chosenPhase, query });
  const page = visible.slice(0, shown);
  const total = phase ? registerCount(phase) : null;
  const typesInScope = artefactTypes.filter(name => scope.some(item => item.types.includes(name)));

  // Any change of filter starts the list again from the first page.
  const change = setter => value => { setter(value); setShown(pageSize); };
  function chooseCapability(value) {
    setCapability(value);
    setPractice('');
    setShown(pageSize);
  }

  function practiceLabel(name) {
    const count = phase ? registerCount(phase, name) : null;
    return count ? `${name} (${count.all})` : name;
  }

  return <section className="artefact-library" aria-labelledby="library-heading">
    <Heading id="library-heading" tabIndex="-1">{heading}</Heading>
    {total && <p className="register-note">The Register holds {total.all} entries for {phase}: {total.runbooks} runbooks, {total.templates} templates, {total.examples} worked examples and {total.other} of other types. They are listed here with the working templates written for this Playbook.</p>}
    {topic && <p className="register-note">This list shows the blank templates for this chapter and the Register entries tagged to this page. The Register's page tags are not always reliable, so search the full library in Templates and examples if something is missing.</p>}
    <div className="library-filters">
      <div className="filter-group">
        <label className="filter-label" htmlFor="library-search">Search titles, descriptions and clients</label>
        <input id="library-search" className="library-search" type="search" value={query} autoComplete="off"
          onChange={event => change(setQuery)(event.target.value)} />
      </div>
      {!pillar && <FilterGroup label="Capability" options={capabilities} value={capability} onChange={chooseCapability} />}
      {(pillar || capability) && <FilterGroup label={`Practice in ${pillar || capability}${phase ? ' (Register entries)' : ''}`} options={practices[pillar || capability]} value={practice} onChange={change(setPractice)} labelFor={practiceLabel} />}
      {!type && <FilterGroup label="Type" options={typesInScope} value={chosenType} onChange={change(setChosenType)} />}
      {!phase && <FilterGroup label="Phase" options={[...phases, 'Any']} value={chosenPhase} onChange={change(setChosenPhase)} labelFor={name => name === 'Any' ? 'Any phase' : name} />}
    </div>
    <p className="library-count" role="status" aria-live="polite">Showing {page.length} of {visible.length} matching entries ({scope.length} in total).</p>
    {visible.length === 0 && <p className="library-empty">Nothing matches these filters.</p>}
    <ul className="artefact-list">
      {page.map(item => <li key={item.id} className="artefact">
        <div className="artefact-heading">
          <h3>{item.link
            ? <a href={item.link} target="_blank" rel="noopener noreferrer">{item.title}<span className="sr-only"> (opens in a new tab)</span></a>
            : item.title}</h3>
          <span className={`artefact-status${item.source === 'playbook' ? ' is-available' : ''}`}>{item.source === 'playbook' ? 'Playbook template' : 'Register'}</span>
        </div>
        {item.note && <p className="artefact-note"><strong>{item.note}</strong></p>}
        <p>{item.description}</p>
        <ul className="tag-list" aria-label="Tags">
          {item.types.map(name => <li key={name} className="tag tag-type">{name}</li>)}
          {!phase && item.phases.map(name => {
            const chapter = chapters.find(entry => entry.phase === name);
            return <li key={name} className="tag">{chapter ? <a href={`#${chapter.path}`}>{name}</a> : name === 'Any' ? 'Any phase' : name}</li>;
          })}
          {item.capabilities.map(name => <li key={name} className="tag tag-capability">{name}</li>)}
          {item.practices.map(name => <li key={name} className="tag">{name}</li>)}
          {item.format && <li className="tag">{item.format}</li>}
          {item.client && <li className="tag">Client: {item.client}</li>}
        </ul>
        {item.asset && assetBodies[item.asset] && <details className="artefact-asset">
          <summary>View the blank template<span className="sr-only">: {item.title}</span></summary>
          <p className="asset-help">Select and copy the Markdown below into your own document.</p>
          <pre tabIndex="0"><code>{assetBodies[item.asset].trim()}</code></pre>
        </details>}
      </li>)}
    </ul>
    {visible.length > shown && <button type="button" className="text-button" onClick={() => setShown(count => count + pageSize)}>Show {Math.min(pageSize, visible.length - shown)} more</button>}
  </section>;
}
