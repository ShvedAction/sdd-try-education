import { describe, expect, it } from 'vitest';
import { getMazeGridSize } from './getMazeGridSize';
import { mazeLevelConfig } from './mazeLevelConfig';

describe('getMazeGridSize', () => {
  it('returns odd sizes growing with level', () => {
    expect(getMazeGridSize(1)).toBe(15);
    expect(getMazeGridSize(2)).toBe(17);
    expect(getMazeGridSize(3)).toBe(19);
  });

  it('caps at config.gridSize.cap', () => {
    expect(getMazeGridSize(100)).toBe(mazeLevelConfig.gridSize.cap);
  });

  it('respects custom config', () => {
    expect(getMazeGridSize(2, { base: 11, perLevel: 4, cap: 21 })).toBe(15);
  });
});
