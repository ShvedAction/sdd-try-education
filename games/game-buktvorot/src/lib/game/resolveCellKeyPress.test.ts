import { describe, expect, it } from 'vitest';
import { SPACE_CHAR } from '../curriculum/curriculumOrder';
import { CORE_LOOP_LABELS } from '../maze/fixtures/coreLoopLabels';
import { CORE_LOOP_MAZE, CORE_LOOP_START } from '../maze/fixtures/coreLoopMaze';
import { getFloorNeighbors } from '../cells/getFloorNeighbors';
import { toCellKey } from '../cells/cellKey';
import { resolveCellKeyPress } from './resolveCellKeyPress';

describe('resolveCellKeyPress', () => {
  it('moves to matching neighbor', () => {
    const neighbors = getFloorNeighbors(CORE_LOOP_MAZE, CORE_LOOP_START);
    const target = neighbors[0]!;
    const char = CORE_LOOP_LABELS.get(toCellKey(target))!;
    const result = resolveCellKeyPress(
      char,
      CORE_LOOP_START,
      CORE_LOOP_MAZE,
      CORE_LOOP_LABELS,
    );
    expect(result).toEqual({ type: 'move', target });
  });

  it('returns wrong for non-neighbor letter', () => {
    const result = resolveCellKeyPress(
      'Я',
      CORE_LOOP_START,
      CORE_LOOP_MAZE,
      CORE_LOOP_LABELS,
      new Set(['Я']),
    );
    expect(result).toEqual({ type: 'wrong' });
  });

  it('moves on space neighbor', () => {
    let spaceTarget: { x: number; y: number } | undefined;
    for (const [key, char] of CORE_LOOP_LABELS.entries()) {
      if (char !== SPACE_CHAR) continue;
      const [x, y] = key.split(',').map(Number);
      const neighbors = getFloorNeighbors(CORE_LOOP_MAZE, { x: x!, y: y! });
      for (const neighbor of neighbors) {
        const result = resolveCellKeyPress(
          SPACE_CHAR,
          neighbor,
          CORE_LOOP_MAZE,
          CORE_LOOP_LABELS,
        );
        if (result.type === 'move') {
          spaceTarget = result.target;
          break;
        }
      }
      if (spaceTarget) break;
    }
    expect(spaceTarget).toBeDefined();
  });
});
