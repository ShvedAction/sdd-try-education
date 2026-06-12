import { describe, expect, it } from 'vitest';
import { CURRICULUM_ORDER } from './curriculumOrder';
import { getUnlockedLetterCount, getUnlockedLetters } from './getUnlockedLetters';

describe('getUnlockedLetters', () => {
  it('level 1 is ОАЛВ', () => {
    expect(getUnlockedLetters(1)).toEqual(['О', 'А', 'Л', 'В']);
  });

  it('level 4 has 10 letters', () => {
    expect(getUnlockedLetterCount(4)).toBe(10);
    expect(getUnlockedLetters(4)).toEqual(CURRICULUM_ORDER.slice(0, 10));
  });

  it('level 15 has 32 letters', () => {
    expect(getUnlockedLetters(15)).toHaveLength(32);
  });

  it('level 16 has full alphabet', () => {
    expect(getUnlockedLetters(16)).toEqual([...CURRICULUM_ORDER]);
    expect(getUnlockedLetters(16)).toHaveLength(33);
  });

  it('level 20 caps at 33', () => {
    expect(getUnlockedLetters(20)).toHaveLength(33);
  });
});
