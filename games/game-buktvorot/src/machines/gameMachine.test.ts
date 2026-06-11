import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createActor } from 'xstate';
import { createLevelContext } from '../lib/game/createLevelContext';
import { WIN_MESSAGE } from '../lib/game/messages';
import { INITIAL_QUEUES } from '../lib/maze/fixtures/coreLoopQueues';
import {
  CORE_LOOP_FINISH,
  CORE_LOOP_MAZE,
  CORE_LOOP_START,
} from '../lib/maze/fixtures/coreLoopMaze';
import { hasPath } from '../lib/maze/hasPath';
import { gameMachine } from './gameMachine';

const SESSION_SEED = 42;

function withFixtureMaze(overrides: Record<string, unknown> = {}) {
  return {
    ...createLevelContext(1, SESSION_SEED, 0, 'playing'),
    grid: CORE_LOOP_MAZE,
    finishPosition: CORE_LOOP_FINISH,
    position: { ...CORE_LOOP_START },
    queues: { ...INITIAL_QUEUES },
    ...overrides,
  };
}

function startActor(input = { sessionSeed: SESSION_SEED }) {
  const actor = createActor(gameMachine, { input });
  actor.start();
  return actor;
}

describe('gameMachine', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('starts in idle and generates maze on START', () => {
    const actor = startActor();
    expect(actor.getSnapshot().matches('idle')).toBe(true);

    actor.send({ type: 'START' });
    const snap = actor.getSnapshot();
    expect(snap.matches('playing')).toBe(true);
    expect(snap.context.lives).toBe(3);
    expect(snap.context.position).toEqual({ x: 1, y: 1 });
    expect(hasPath(snap.context.grid, snap.context.position, snap.context.finishPosition)).toBe(
      true,
    );
  });

  it('moves on correct key', () => {
    const actor = createActor(gameMachine, {
      input: { sessionSeed: SESSION_SEED },
      snapshot: gameMachine.resolveState({
        value: 'playing',
        context: withFixtureMaze(),
      }),
    });
    actor.start();
    actor.send({ type: 'KEY_PRESSED', char: 'А' });

    const snap = actor.getSnapshot();
    expect(snap.matches('playing')).toBe(true);
    expect(snap.context.position).toEqual({ x: 2, y: 1 });
  });

  it('bumps into wall without losing life', () => {
    const actor = createActor(gameMachine, {
      input: { sessionSeed: SESSION_SEED },
      snapshot: gameMachine.resolveState({
        value: 'playing',
        context: withFixtureMaze(),
      }),
    });
    actor.start();
    actor.send({ type: 'KEY_PRESSED', char: 'Ф' });

    const snap = actor.getSnapshot();
    expect(snap.context.lives).toBe(3);
    expect(snap.context.position).toEqual({ x: 1, y: 1 });
    expect(snap.context.bumpDirection).toBe('up');
  });

  it('blocks input after wrong key then returns to playing', () => {
    const actor = startActor();
    actor.send({ type: 'START' });
    actor.send({ type: 'KEY_PRESSED', char: 'Я' });

    expect(actor.getSnapshot().matches('inputBlocked')).toBe(true);
    expect(actor.getSnapshot().context.lives).toBe(2);

    vi.advanceTimersByTime(1000);
    expect(actor.getSnapshot().matches('playing')).toBe(true);
  });

  it('wins when moving onto finish', () => {
    const actor = createActor(gameMachine, {
      input: { sessionSeed: SESSION_SEED },
      snapshot: gameMachine.resolveState({
        value: 'playing',
        context: withFixtureMaze({ position: { x: 4, y: 5 } }),
      }),
    });
    actor.start();
    actor.send({ type: 'KEY_PRESSED', char: 'А' });

    const snap = actor.getSnapshot();
    expect(snap.matches('won')).toBe(true);
    expect(snap.context.position).toEqual(CORE_LOOP_FINISH);
    expect(snap.context.message).toBe(WIN_MESSAGE);
  });

  it('advances level on NEXT_LEVEL from won', () => {
    const actor = createActor(gameMachine, {
      input: { sessionSeed: SESSION_SEED },
      snapshot: gameMachine.resolveState({
        value: 'won',
        context: withFixtureMaze({
          status: 'won',
          message: WIN_MESSAGE,
          position: CORE_LOOP_FINISH,
        }),
      }),
    });
    actor.start();
    actor.send({ type: 'NEXT_LEVEL' });

    const snap = actor.getSnapshot();
    expect(snap.matches('playing')).toBe(true);
    expect(snap.context.level).toBe(2);
    expect(snap.context.position).toEqual({ x: 1, y: 1 });
    expect(snap.context.retrySalt).toBe(0);
  });

  it('starts on idle head char and moves', () => {
    const actor = startActor();
    actor.send({ type: 'KEY_PRESSED', char: 'А' });

    const snap = actor.getSnapshot();
    expect(snap.matches('playing')).toBe(true);
    expect(snap.context.position.x).toBeGreaterThan(1);
    expect(snap.context.lastPressedChar).toBe('А');
  });

  it('starts on idle non-head char without losing life', () => {
    const actor = startActor();
    actor.send({ type: 'KEY_PRESSED', char: 'Я' });

    const snap = actor.getSnapshot();
    expect(snap.matches('playing')).toBe(true);
    expect(snap.context.lives).toBe(3);
    expect(snap.context.position).toEqual({ x: 1, y: 1 });
  });

  it('RETRY increments retrySalt and regenerates', () => {
    const actor = createActor(gameMachine, {
      input: { sessionSeed: SESSION_SEED },
      snapshot: gameMachine.resolveState({
        value: 'lost',
        context: withFixtureMaze({ status: 'lost', lives: 0, retrySalt: 0 }),
      }),
    });
    actor.start();
    actor.send({ type: 'RETRY' });

    const snap = actor.getSnapshot();
    expect(snap.matches('playing')).toBe(true);
    expect(snap.context.retrySalt).toBe(1);
    expect(snap.context.level).toBe(1);
  });
});
