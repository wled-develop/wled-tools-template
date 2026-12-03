import type { SiteConfig } from '../shared';

/**
 * Site configuration of the template demo. Each project replaces this file with its own
 * values (title and colour sequence from its legacy page, its parts of the legal texts).
 */
export const site: SiteConfig = {
  tool: 'install',
  title: { de: 'WLED Software Installation', en: 'WLED Software Installation' },
  languages: ['de', 'en'],
  legal: { webSerial: true },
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
