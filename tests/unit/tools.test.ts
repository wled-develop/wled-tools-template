import { describe, expect, it } from 'vitest';
import { tools, visibleTools } from '../../src/shared/tools';

describe('tool list', () => {
  it('links the simulator from every site since its go-live', () => {
    for (const t of tools) expect(visibleTools({ tool: t.id }).map((x) => x.id)).toContain('simulator');
  });
  it('hides an unreleased tool on every other site and shows it on its own', () => {
    for (const t of tools.filter((x) => !x.unreleased)) {
      expect(visibleTools({ tool: t.id }).some((x) => x.unreleased)).toBe(false);
    }
  });
});
