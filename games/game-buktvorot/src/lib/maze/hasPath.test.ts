import { describe, expect, it } from 'vitest';
import { CORE_LOOP_MAZE, CORE_LOOP_FINISH, CORE_LOOP_START } from './fixtures/coreLoopMaze';
import { hasPath, shortestPathCells, shortestPathLength } from './hasPath';

describe('hasPath', () => {
  it('finds path in fixture maze', () => {
    expect(hasPath(CORE_LOOP_MAZE, CORE_LOOP_START, CORE_LOOP_FINISH)).toBe(true);
  });

  it('returns shortest path length', () => {
    const len = shortestPathLength(CORE_LOOP_MAZE, CORE_LOOP_START, CORE_LOOP_FINISH);
    expect(len).not.toBeNull();
    expect(len!).toBeGreaterThan(0);
  });

  it('reconstructs shortest path cells', () => {
    const path = shortestPathCells(CORE_LOOP_MAZE, CORE_LOOP_START, CORE_LOOP_FINISH)!;
    const len = shortestPathLength(CORE_LOOP_MAZE, CORE_LOOP_START, CORE_LOOP_FINISH)!;
    expect(path[0]).toEqual(CORE_LOOP_START);
    expect(path[path.length - 1]).toEqual(CORE_LOOP_FINISH);
    expect(path.length).toBe(len + 1);
  });
});
