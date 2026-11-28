import type { SiteConfig } from '../shared';
import legal from './legal.json';

/**
 * Site configuration of the template demo. Each project replaces this file with its own
 * values (title and colour sequence from its legacy page, its own legal texts).
 */
export const site: SiteConfig = {
  tool: 'install',
  title: { de: 'WLED Software Installation', en: 'WLED Software Installation' },
  languages: ['de', 'en'],
  legal: { imprint: legal.imprint, privacy: legal.privacy },
  counter: true,
};

/** legacy colour sequence of the install page title; invalid CSS names corrected (G-35) */
export const titleColors = [
  'red',
  'orange',
  'darkblue',
  'lightpink',
  'blue',
  'violet',
  'orchid',
  'hotpink',
  'deeppink',
  'lightcoral',
  'darkmagenta',
  'mediumblue',
  'orange',
  'red',
  'dodgerblue',
  'mediumpurple',
  'darkolivegreen',
  'orangered',
  'brown',
  'darkgreen',
  'seagreen',
  'crimson',
  'magenta',
  'darksalmon',
] as const;
