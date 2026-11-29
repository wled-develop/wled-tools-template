/**
 * Per-site configuration passed to the shared shell. Everything site-specific (title, legal
 * texts, languages) lives in src/app/site.ts; src/shared/ stays identical in all projects.
 */
export type Lang = 'de' | 'en' | 'ru' | 'ua';
export type LocalizedText = { de: string; en: string } & Partial<Record<Exclude<Lang, 'de' | 'en'>, string>>;
export type ToolId = 'install' | 'calculator' | 'compile' | 'faq' | 'wiring';

export interface SiteConfig {
  tool: ToolId;
  /** coloured page title, e.g. "WLED Software Installation" (G-35) */
  title: LocalizedText;
  languages: readonly Lang[];
  /**
   * Site-specific legal HTML (hard rule 3), rendered as trusted static content. The imprint is the
   * same for all sites and lives in src/shared/legal/imprint.json.
   */
  legal: { privacy: LocalizedText };
  /** count one visit per browser (G-23); always off in dev, tests and automated browsers */
  counter: boolean;
}

/** Text in the current language, falling back to English, then German. */
export function pick(text: LocalizedText, lang: Lang): string {
  return text[lang] ?? text.en ?? text.de;
}
