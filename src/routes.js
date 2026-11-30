import { chapters, hubs, tasks } from './content.js';

export const pages = [
  ...hubs.map(hub => ({ ...hub, kind: 'hub' })),
  ...chapters.map(chapter => ({ ...chapter, kind: 'chapter' })),
  ...tasks.map(task => ({ ...task, kind: 'guide' })),
];

export function resolveRoute(hash) {
  const path = hash === '' || hash === '#' ? '/' : hash.slice(1).replace(/\/+$/, '') || '/';
  if (path === '/') return { kind: 'home', path };
  const page = pages.find(item => item.path === path);
  return page ? { kind: 'page', path, page } : { kind: 'not-found', path };
}
