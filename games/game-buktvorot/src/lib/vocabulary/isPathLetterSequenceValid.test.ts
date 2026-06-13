import { describe, expect, it } from 'vitest';
import { isPathLetterSequenceValid } from './isPathLetterSequenceValid';

describe('isPathLetterSequenceValid', () => {
  it('rejects adjacent duplicate letters', () => {
    expect(isPathLetterSequenceValid(['А', 'Б', 'Б'])).toBe(false);
    expect(isPathLetterSequenceValid(['В', 'О', 'Л'])).toBe(true);
  });
});
