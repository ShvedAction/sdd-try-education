import { describe, expect, it } from 'vitest';
import { hasPath } from '../hasPath';
import { CORE_LOOP_MAZE, CORE_LOOP_FINISH, CORE_LOOP_START } from './coreLoopMaze';

describe('coreLoopMaze fixture', () => {
  it('has path from start to finish', () => {
    expect(hasPath(CORE_LOOP_MAZE, CORE_LOOP_START, CORE_LOOP_FINISH)).toBe(true);
  });

  it('start is not on finish', () => {
    expect(CORE_LOOP_START).not.toEqual(CORE_LOOP_FINISH);
  });
});
