import { describe, expect, it } from 'vitest';
import { getLocaleBundle } from '../locale/bundle';
import {
  CORE_LOOP_FINISH,
  CORE_LOOP_MAZE,
  CORE_LOOP_START,
} from '../maze/fixtures/coreLoopMaze';
import { shortestPathCells } from '../maze/hasPath';
import { createSeededRandom } from '../maze/prng';
import { pickPathLetterPlan } from './pickPathLetterPlan';

describe('pickPathLetterPlan', () => {
  it('picks a morpheme for L1 path', () => {
    const path = shortestPathCells(CORE_LOOP_MAZE, CORE_LOOP_START, CORE_LOOP_FINISH)!;
    const bundle = getLocaleBundle('ru');
    const plan = pickPathLetterPlan(path, 1, bundle, createSeededRandom(42));

    expect(plan).not.toBeNull();
    expect(plan!.segments.length).toBeGreaterThan(0);
    expect(plan!.letters.length).toBe(path.length);
    const firstSegment = plan!.segments[0]!.text;
    expect(['ВОЛ', 'ЛОВ', 'ВАЛ', 'ОВА', 'ОВАЛ']).toContain(firstSegment);
  });
});
