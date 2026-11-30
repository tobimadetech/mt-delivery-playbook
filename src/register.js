// The four capability pillars, the 17 practices inside them, and counts from the
// CMS Register (src/registerData.js).
import { registerEntries, registerPillars } from './registerData.js';

// The practices inside each capability pillar, in Register order.
export const practices = registerPillars;
export const practiceNames = Object.values(practices).flat();

export function pillarOf(practice) {
  return Object.keys(practices).find(pillar => practices[pillar].includes(practice));
}

const has = (entry, type) => entry.types.includes(type);
const isCore = entry => has(entry, 'Runbook') || has(entry, 'Template') || has(entry, 'Worked example');

// Counts of Register entries for a phase, optionally for one practice.
export function registerCount(phase, practice = '') {
  const rows = registerEntries.filter(entry => entry.phases.includes(phase) && (!practice || entry.practices.includes(practice)));
  if (!rows.length && !registerEntries.some(entry => entry.phases.includes(phase))) return null;
  return {
    runbooks: rows.filter(entry => has(entry, 'Runbook')).length,
    templates: rows.filter(entry => has(entry, 'Template')).length,
    examples: rows.filter(entry => has(entry, 'Worked example')).length,
    other: rows.filter(entry => !isCore(entry)).length,
    core: rows.filter(isCore).length,
    all: rows.length,
  };
}
