import { describe, expect, it } from 'vitest';
import { tools, visibleTools } from '../../src/shared/tools';

describe('tool list', () => {
  it('hides an unreleased tool on every other site and shows it on its own', () => {
    for (const t of tools.filter((x) => !x.unreleased)) {
      expect(visibleTools({ tool: t.id }).some((x) => x.unreleased)).toBe(false);
    }
    expect(visibleTools({ tool: 'simulator' }).map((x) => x.id)).toContain('simulator');
  });
});
