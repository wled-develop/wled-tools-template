import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { imprint, pick } from '../../src/shared';

const h = (s: string) => createHash('sha256').update(s).digest('hex').slice(0, 16);

describe('shared imprint (docs/rechtstexte-pruefung.md 3.2)', () => {
  it('keeps the approved wording (hard rule 3): a change needs the owner and a new hash here', () => {
    expect({ de: h(imprint.de), en: h(imprint.en) }).toEqual({ de: 'c35be17bebf21095', en: '72804c3231525b1e' });
  });

  it('names the current law, the trade name and the VAT ID in both languages', () => {
    expect(imprint.de).toContain('§ 5 DDG');
    expect(imprint.en).toContain('Section 5 of the German Digital Services Act (DDG)');
    for (const text of [imprint.de, imprint.en]) {
      expect(text).toContain('MyHome-Control, Dr.-Ing. Wladislaw Waag');
      expect(text).toContain('DE350481882');
      expect(text).toMatch(/18 (Abs\. 2|\(2\)).*MStV/);
      expect(text).toMatch(/mailto:[^"@]+@[^"]+"/);
    }
  });

  it('shows the English text for Russian and Ukrainian', () => {
    expect(pick(imprint, 'ru')).toBe(imprint.en);
    expect(pick(imprint, 'ua')).toBe(imprint.en);
  });

  it('no legal text refers to the repealed TMG any more', () => {
    const texts = [readFileSync('src/shared/legal/imprint.json', 'utf8'), readFileSync('src/app/legal.json', 'utf8')];
    for (const t of texts) expect(t).not.toMatch(/\bTMG\b/);
  });
});
