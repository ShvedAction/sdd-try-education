import { describe, expect, it } from 'vitest';
import { CORE_LOOP_FINISH, CORE_LOOP_START } from '../maze/fixtures/coreLoopMaze';
import { isAtFinish } from './isAtFinish';

describe('isAtFinish', () => {
  it('returns true on finish cell', () => {
    expect(isAtFinish(CORE_LOOP_FINISH, CORE_LOOP_FINISH)).toBe(true);
  });

  it('returns false on start', () => {
    expect(isAtFinish(CORE_LOOP_START, CORE_LOOP_FINISH)).toBe(false);
  });

  it('returns false for adjacent cell', () => {
    expect(isAtFinish({ x: 4, y: 5 }, CORE_LOOP_FINISH)).toBe(false);
  });
});
