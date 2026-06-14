import { describe, expect, it } from 'vitest';
import { getLocaleBundle } from '../locale/bundle';
import {
  CORE_LOOP_FINISH,
  CORE_LOOP_MAZE,
  CORE_LOOP_START,
} from '../maze/fixtures/coreLoopMaze';
import { shortestPathCells } from '../maze/hasPath';
import { createSeededRandom } from '../maze/prng';
import { SPACE_CHAR } from '../locale/ru/curriculum';
import { layoutSegmentsOnPath, pickPathLetterPlan } from './pickPathLetterPlan';

describe('pickPathLetterPlan', () => {
  it('picks a morpheme for L1 path', () => {
    const path = shortestPathCells(CORE_LOOP_MAZE, CORE_LOOP_START, CORE_LOOP_FINISH)!;
    const bundle = getLocaleBundle('ru');
    const plan = pickPathLetterPlan(path, 1, bundle, createSeededRandom(42));

    expect(plan).not.toBeNull();
    expect(plan!.segments.length).toBeGreaterThan(0);
    expect(plan!.segments[0]!.startIndex).toBe(0);
  });

  it('layout spreads segments with spaces', () => {
    const bundle = getLocaleBundle('ru');
    const entries = [
      bundle.lexicon.find((e) => e.text === 'ВОЛ')!,
      bundle.lexicon.find((e) => e.text === 'ЛОВ')!,
    ];
    const plan = layoutSegmentsOnPath(14, entries, ['О', 'А', 'Л', 'В', SPACE_CHAR], createSeededRandom(1));

    expect(plan).not.toBeNull();
    expect(plan!.segments).toHaveLength(2);
    expect(plan!.segments[0]!.startIndex).toBe(0);
    expect(plan!.segments[1]!.startIndex).toBeGreaterThan(3);
    expect(plan!.letters).toContain(SPACE_CHAR);
  });
});
