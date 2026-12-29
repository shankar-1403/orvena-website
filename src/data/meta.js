import { PATHS } from './content.js';

/* Title and description of each page, used in the browser and by the build */
export const SITE = {
  title: 'Orvena',
  description: 'See what Orvena does for you: families, doctors, chemists, labs and companies on one connected health record.'
};
export const PAGES = PATHS.map(p => ({ id: p.id, title: `${p.door} | ${SITE.title}`, description: p.lede }));
/* Old page address: the one that replaced it */
export const MOVED = { company: 'corporate' };
export const NOT_FOUND = { title: `Page not found | ${SITE.title}`, description: SITE.description };
export const pageMeta = id => PAGES.find(p => p.id === id) ?? SITE;
