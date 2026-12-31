import type { LocalizedText, SiteConfig, ToolId } from './config';
import data from './tools.json';

export interface Tool {
  id: ToolId;
  url: string;
  name: LocalizedText;
  /** not live yet: shown only on the tool's own site, so other sites never link to a missing page */
  unreleased?: boolean;
}

export const tools = data as Tool[];

/** Tools offered in the header and footer of a site (G-02, G-03). */
export const visibleTools = (site: Pick<SiteConfig, 'tool'>): Tool[] => tools.filter((t) => !t.unreleased || t.id === site.tool);
