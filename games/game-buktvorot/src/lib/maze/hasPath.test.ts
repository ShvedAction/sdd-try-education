import { describe, expect, it } from 'vitest';
import { CORE_LOOP_MAZE, CORE_LOOP_FINISH, CORE_LOOP_START } from './fixtures/coreLoopMaze';
import { hasPath, shortestPathLength } from './hasPath';

describe('hasPath', () => {
  it('finds path in fixture maze', () => {
    expect(hasPath(CORE_LOOP_MAZE, CORE_LOOP_START, CORE_LOOP_FINISH)).toBe(true);
  });

  it('returns shortest path length', () => {
    const len = shortestPathLength(CORE_LOOP_MAZE, CORE_LOOP_START, CORE_LOOP_FINISH);
    expect(len).not.toBeNull();
    expect(len!).toBeGreaterThan(0);
  });
});
