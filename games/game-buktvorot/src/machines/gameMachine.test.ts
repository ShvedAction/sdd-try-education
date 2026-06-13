import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createActor } from 'xstate';
import { getFloorNeighbors } from '../lib/cells/getFloorNeighbors';
import { toCellKey } from '../lib/cells/cellKey';
import { getUnlockedLetters } from '../lib/curriculum/getUnlockedLetters';
import { MAX_LIVES, STREAK_FOR_LIFE } from '../lib/game/livesConfig';
import { createLevelContext } from '../lib/game/createLevelContext';
import { WIN_MESSAGE } from '../lib/game/messages';
import { emptyLevelSessionStats } from '../lib/stats/levelSessionStats';
import {
  CORE_LOOP_FINISH,
  CORE_LOOP_MAZE,
  CORE_LOOP_START,
} from '../lib/maze/fixtures/coreLoopMaze';
import { CORE_LOOP_LABELS } from '../lib/maze/fixtures/coreLoopLabels';
import { hasPath } from '../lib/maze/hasPath';
import { gameMachine } from './gameMachine';

const SESSION_SEED = 42;

function withFixtureLevel(overrides: Record<string, unknown> = {}) {
  return {
    ...createLevelContext(4, SESSION_SEED, 0, 'playing'),
    grid: CORE_LOOP_MAZE,
    finishPosition: CORE_LOOP_FINISH,
    position: { ...CORE_LOOP_START },
    cellLabels: CORE_LOOP_LABELS,
    startPosition: { ...CORE_LOOP_START },
    shortestPath: 12,
    stats: emptyLevelSessionStats(),
    ...overrides,
  };
}

function neighborChar(
  grid: typeof CORE_LOOP_MAZE,
  cellLabels: ReadonlyMap<string, string>,
  position: { x: number; y: number },
  targetNeighbor?: { x: number; y: number },
) {
  const neighbors = getFloorNeighbors(grid, position);
  const pick = targetNeighbor
    ? neighbors.find((n) => n.x === targetNeighbor.x && n.y === targetNeighbor.y)!
    : neighbors[0]!;
  return cellLabels.get(toCellKey(pick))!;
}

function startActor(input: { sessionSeed: number; highestUnlockedLevel?: number } = {
  sessionSeed: SESSION_SEED,
}) {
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
    expect(snap.context.lives).toBe(MAX_LIVES);
    expect(snap.context.position).toEqual({ x: 1, y: 1 });
    expect(snap.context.cellLabels.size).toBeGreaterThan(0);
    expect(hasPath(snap.context.grid, snap.context.position, snap.context.finishPosition)).toBe(
      true,
    );
  });

  it('level 1 START uses curriculum symbols in labels', () => {
    const actor = startActor();
    actor.send({ type: 'START' });
    const allowed = new Set(getUnlockedLetters(1));
    for (const char of actor.getSnapshot().context.cellLabels.values()) {
      expect(allowed.has(char)).toBe(true);
    }
  });

  it('START uses highestUnlockedLevel from input', () => {
    const actor = startActor({ sessionSeed: SESSION_SEED, highestUnlockedLevel: 3 });
    expect(actor.getSnapshot().context.level).toBe(3);
    expect(actor.getSnapshot().context.highestUnlockedLevel).toBe(3);

    actor.send({ type: 'START' });
    expect(actor.getSnapshot().context.level).toBe(3);
  });

  it('RESET_PROGRESS returns to level 1 idle', () => {
    const actor = startActor({ sessionSeed: SESSION_SEED, highestUnlockedLevel: 5 });
    actor.send({ type: 'RESET_PROGRESS' });
    const snap = actor.getSnapshot();
    expect(snap.matches('idle')).toBe(true);
    expect(snap.context.level).toBe(1);
    expect(snap.context.highestUnlockedLevel).toBe(1);
  });

  it('win bumps highestUnlockedLevel', () => {
    const actor = createActor(gameMachine, {
      input: { sessionSeed: SESSION_SEED },
      snapshot: gameMachine.resolveState({
        value: 'playing',
        context: withFixtureLevel({
          level: 2,
          highestUnlockedLevel: 2,
          position: { x: 4, y: 5 },
        }),
      }),
    });
    actor.start();
    const char = neighborChar(
      CORE_LOOP_MAZE,
      CORE_LOOP_LABELS,
      { x: 4, y: 5 },
      CORE_LOOP_FINISH,
    );
    actor.send({ type: 'KEY_PRESSED', char });
    expect(actor.getSnapshot().context.highestUnlockedLevel).toBe(3);
  });

  it('moves on neighbor letter', () => {
    const actor = createActor(gameMachine, {
      input: { sessionSeed: SESSION_SEED },
      snapshot: gameMachine.resolveState({
        value: 'playing',
        context: withFixtureLevel(),
      }),
    });
    actor.start();
    const char = neighborChar(CORE_LOOP_MAZE, CORE_LOOP_LABELS, CORE_LOOP_START);
    actor.send({ type: 'KEY_PRESSED', char });

    const snap = actor.getSnapshot();
    expect(snap.matches('playing')).toBe(true);
    expect(snap.context.position).not.toEqual(CORE_LOOP_START);
  });

  it('blocks input after wrong key then returns to playing', () => {
    const actor = startActor();
    actor.send({ type: 'START' });
    actor.send({ type: 'KEY_PRESSED', char: 'Я' });

    expect(actor.getSnapshot().matches('inputBlocked')).toBe(true);
    expect(actor.getSnapshot().context.lives).toBe(MAX_LIVES - 1);

    vi.advanceTimersByTime(1000);
    expect(actor.getSnapshot().matches('playing')).toBe(true);
  });

  it('wins when moving onto finish', () => {
    const actor = createActor(gameMachine, {
      input: { sessionSeed: SESSION_SEED },
      snapshot: gameMachine.resolveState({
        value: 'playing',
        context: withFixtureLevel({ position: { x: 4, y: 5 } }),
      }),
    });
    actor.start();
    const char = neighborChar(
      CORE_LOOP_MAZE,
      CORE_LOOP_LABELS,
      { x: 4, y: 5 },
      CORE_LOOP_FINISH,
    );
    actor.send({ type: 'KEY_PRESSED', char });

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
        context: withFixtureLevel({
          level: 1,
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

  it('starts on idle neighbor letter and moves', () => {
    const actor = startActor();
    const idleContext = actor.getSnapshot().context;
    const char = neighborChar(
      idleContext.grid,
      idleContext.cellLabels,
      idleContext.position,
    );
    actor.send({ type: 'KEY_PRESSED', char });

    const snap = actor.getSnapshot();
    expect(snap.matches('playing')).toBe(true);
    expect(snap.context.lastPressedChar).toBe(char);
    expect(snap.context.position).not.toEqual({ x: 1, y: 1 });
  });

  it('idle wrong key loses life', () => {
    const actor = startActor();
    actor.send({ type: 'KEY_PRESSED', char: 'Я' });

    const snap = actor.getSnapshot();
    expect(snap.matches('inputBlocked')).toBe(true);
    expect(snap.context.lives).toBe(MAX_LIVES - 1);
  });

  it('RETRY keeps same level and maze', () => {
    const lostContext = withFixtureLevel({
      status: 'lost',
      lives: 0,
      level: 4,
      retrySalt: 0,
      position: { x: 3, y: 3 },
    });
    const actor = createActor(gameMachine, {
      input: { sessionSeed: SESSION_SEED },
      snapshot: gameMachine.resolveState({
        value: 'lost',
        context: lostContext,
      }),
    });
    actor.start();
    actor.send({ type: 'RETRY' });

    const snap = actor.getSnapshot();
    expect(snap.matches('playing')).toBe(true);
    expect(snap.context.level).toBe(4);
    expect(snap.context.retrySalt).toBe(0);
    expect(snap.context.grid).toBe(lostContext.grid);
    expect(snap.context.cellLabels).toBe(lostContext.cellLabels);
    expect(snap.context.position).toEqual(CORE_LOOP_START);
    expect(snap.context.lives).toBe(MAX_LIVES);
    expect(snap.context.stats).toEqual(emptyLevelSessionStats());
  });

  it('restores a life after streak milestone', () => {
    const actor = createActor(gameMachine, {
      input: { sessionSeed: SESSION_SEED },
      snapshot: gameMachine.resolveState({
        value: 'playing',
        context: withFixtureLevel({
          lives: 3,
          stats: {
            ...emptyLevelSessionStats(),
            correctStreak: STREAK_FOR_LIFE - 1,
          },
        }),
      }),
    });
    actor.start();
    const char = neighborChar(CORE_LOOP_MAZE, CORE_LOOP_LABELS, CORE_LOOP_START);
    actor.send({ type: 'KEY_PRESSED', char });

    const snap = actor.getSnapshot();
    expect(snap.context.lives).toBe(4);
    expect(snap.context.stats.correctStreak).toBe(0);
  });
});
