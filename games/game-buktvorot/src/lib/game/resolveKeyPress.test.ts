import { describe, expect, it } from 'vitest';
import { CORE_LOOP_MAZE, CORE_LOOP_START } from '../maze/fixtures/coreLoopMaze';
import { INITIAL_QUEUES } from '../maze/fixtures/coreLoopQueues';
import { resolveKeyPress } from './resolveKeyPress';

describe('resolveKeyPress', () => {
  it('returns move for correct head with open path', () => {
    const result = resolveKeyPress('А', INITIAL_QUEUES, CORE_LOOP_START, CORE_LOOP_MAZE);
    expect(result).toEqual({ type: 'move', direction: 'right' });
  });

  it('returns bump for correct head into wall', () => {
    const result = resolveKeyPress('Ф', INITIAL_QUEUES, CORE_LOOP_START, CORE_LOOP_MAZE);
    expect(result).toEqual({ type: 'bump', direction: 'up' });
  });

  it('returns wrong for non-head letter', () => {
    const result = resolveKeyPress('Я', INITIAL_QUEUES, CORE_LOOP_START, CORE_LOOP_MAZE);
    expect(result).toEqual({ type: 'wrong' });
  });

  it('returns ignore for empty char', () => {
    expect(resolveKeyPress('', INITIAL_QUEUES, CORE_LOOP_START, CORE_LOOP_MAZE)).toEqual({
      type: 'ignore',
    });
  });

  it('returns wrong for letter outside allowed curriculum pool', () => {
    const allowed = new Set(['О', 'А', 'Л', 'В']);
    const result = resolveKeyPress('Я', INITIAL_QUEUES, CORE_LOOP_START, CORE_LOOP_MAZE, allowed);
    expect(result).toEqual({ type: 'wrong' });
  });
});
