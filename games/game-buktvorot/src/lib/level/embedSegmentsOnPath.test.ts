import { describe, expect, it } from 'vitest';
import { embedSegmentsOnPath } from './embedSegmentsOnPath';

describe('embedSegmentsOnPath', () => {
  it('maps segment cells to plan letters', () => {
    const cells = [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 2, y: 0 },
      { x: 3, y: 0 },
    ];
    const fixed = embedSegmentsOnPath(cells, {
      letters: ['В', 'О', 'Л', 'А'],
      segments: [{ text: 'ВОЛ', tier: 'morpheme', startIndex: 0 }],
    });

    expect(fixed.size).toBe(3);
    expect(fixed.get('0,0')).toBe('В');
    expect(fixed.has('3,0')).toBe(false);
  });
});
