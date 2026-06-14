import { describe, expect, it } from 'vitest';
import { generateLevel } from './generateLevel';
import { analyzePathWords } from './pathWordsDebug';

describe('pathWordsDebug', () => {
  it('formats path string for level 1', () => {
    const level = generateLevel(1, 42);
    const debug = analyzePathWords(level);
    expect(debug).not.toBeNull();
    expect(debug!.pathLength).toBeGreaterThan(2);
    expect(debug!.pathString.length).toBe(debug!.pathLength);
  });
});
