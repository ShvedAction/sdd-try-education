import { describe, expect, it } from 'vitest';
import { CURRICULUM_ORDER, SPACE_CHAR } from './curriculumOrder';
import { getUnlockedLetterCount, getUnlockedLetters } from './getUnlockedLetters';

describe('getUnlockedLetters', () => {
  it('level 1 is ОАЛВ + space', () => {
    expect(getUnlockedLetters(1)).toEqual(['О', 'А', 'Л', 'В', SPACE_CHAR]);
  });

  it('level 4 has 11 symbols', () => {
    expect(getUnlockedLetterCount(4)).toBe(11);
    expect(getUnlockedLetters(4)).toEqual(CURRICULUM_ORDER.slice(0, 11));
  });

  it('level 15 has 33 symbols', () => {
    expect(getUnlockedLetters(15)).toHaveLength(33);
  });

  it('level 16 has full curriculum', () => {
    expect(getUnlockedLetters(16)).toEqual([...CURRICULUM_ORDER]);
    expect(getUnlockedLetters(16)).toHaveLength(34);
  });

  it('level 20 caps at 34', () => {
    expect(getUnlockedLetters(20)).toHaveLength(34);
  });
});
