import { describe, expect, it } from 'vitest';
import { CURRICULUM_ORDER } from '../curriculum/curriculumOrder';
import { getUnlockedLetters } from '../curriculum/getUnlockedLetters';
import { getLocaleBundle } from './bundle';

describe('locale bundle', () => {
  it('returns RU bundle with curriculum and lexicon', () => {
    const bundle = getLocaleBundle('ru');
    expect(bundle.id).toBe('ru');
    expect(bundle.curriculumOrder).toEqual(CURRICULUM_ORDER);
    expect(bundle.lexicon.length).toBeGreaterThan(0);
    expect(bundle.mapKeyToChar('KeyF')).toBe('А');
  });

  it('getUnlockedLetters matches legacy for RU', () => {
    expect(getUnlockedLetters(1, 'ru')).toEqual(getUnlockedLetters(1));
  });
});
