import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createActor } from 'xstate';
import { createLevelContext } from '../lib/game/createLevelContext';
import { WIN_MESSAGE } from '../lib/game/messages';
import { CORE_LOOP_FINISH } from '../lib/maze/fixtures/coreLoopMaze';
import { gameMachine } from './gameMachine';

describe('gameMachine', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('starts in idle and resets on START', () => {
    const actor = createActor(gameMachine);
    actor.start();
    expect(actor.getSnapshot().matches('idle')).toBe(true);

    actor.send({ type: 'START' });
    const snap = actor.getSnapshot();
    expect(snap.matches('playing')).toBe(true);
    expect(snap.context.lives).toBe(3);
    expect(snap.context.position).toEqual({ x: 1, y: 1 });
  });

  it('moves on correct key', () => {
    const actor = createActor(gameMachine);
    actor.start();
    actor.send({ type: 'START' });
    actor.send({ type: 'KEY_PRESSED', char: 'А' });

    const snap = actor.getSnapshot();
    expect(snap.matches('playing')).toBe(true);
    expect(snap.context.position).toEqual({ x: 2, y: 1 });
  });

  it('bumps into wall without losing life', () => {
    const actor = createActor(gameMachine);
    actor.start();
    actor.send({ type: 'START' });
    actor.send({ type: 'KEY_PRESSED', char: 'Ф' });

    const snap = actor.getSnapshot();
    expect(snap.context.lives).toBe(3);
    expect(snap.context.position).toEqual({ x: 1, y: 1 });
    expect(snap.context.bumpDirection).toBe('up');
  });

  it('blocks input after wrong key then returns to playing', () => {
    const actor = createActor(gameMachine);
    actor.start();
    actor.send({ type: 'START' });
    actor.send({ type: 'KEY_PRESSED', char: 'Я' });

    expect(actor.getSnapshot().matches('inputBlocked')).toBe(true);
    expect(actor.getSnapshot().context.lives).toBe(2);

    vi.advanceTimersByTime(1000);
    expect(actor.getSnapshot().matches('playing')).toBe(true);
  });

  it('ignores key during inputBlocked', () => {
    const actor = createActor(gameMachine);
    actor.start();
    actor.send({ type: 'START' });
    actor.send({ type: 'KEY_PRESSED', char: 'Я' });
    actor.send({ type: 'KEY_PRESSED', char: 'Я' });

    expect(actor.getSnapshot().context.lives).toBe(2);
  });

  it('transitions to lost when lives reach zero', () => {
    const actor = createActor(gameMachine);
    actor.start();
    actor.send({ type: 'START' });

    actor.send({ type: 'KEY_PRESSED', char: 'Я' });
    vi.advanceTimersByTime(1000);
    actor.send({ type: 'KEY_PRESSED', char: 'Я' });
    vi.advanceTimersByTime(1000);
    actor.send({ type: 'KEY_PRESSED', char: 'Я' });
    vi.advanceTimersByTime(1000);

    expect(actor.getSnapshot().matches('lost')).toBe(true);
  });

  it('wins when moving onto finish', () => {
    const actor = createActor(gameMachine, {
      snapshot: gameMachine.resolveState({
        value: 'playing',
        context: {
          ...createLevelContext(1),
          position: { x: 4, y: 5 },
        },
      }),
    });
    actor.start();
    actor.send({ type: 'KEY_PRESSED', char: 'А' });

    const snap = actor.getSnapshot();
    expect(snap.matches('won')).toBe(true);
    expect(snap.context.position).toEqual(CORE_LOOP_FINISH);
    expect(snap.context.message).toBe(WIN_MESSAGE);
    expect(snap.context.level).toBe(1);
  });

  it('advances level on NEXT_LEVEL from won', () => {
    const actor = createActor(gameMachine, {
      snapshot: gameMachine.resolveState({
        value: 'won',
        context: {
          ...createLevelContext(1, 'won', WIN_MESSAGE),
          position: CORE_LOOP_FINISH,
        },
      }),
    });
    actor.start();
    actor.send({ type: 'NEXT_LEVEL' });

    const snap = actor.getSnapshot();
    expect(snap.matches('playing')).toBe(true);
    expect(snap.context.level).toBe(2);
    expect(snap.context.position).toEqual({ x: 1, y: 1 });
    expect(snap.context.lives).toBe(3);
  });

  it('resets on RETRY from lost', () => {
    const actor = createActor(gameMachine);
    actor.start();
    actor.send({ type: 'START' });

    for (let i = 0; i < 3; i++) {
      actor.send({ type: 'KEY_PRESSED', char: 'Я' });
      vi.advanceTimersByTime(1000);
    }

    actor.send({ type: 'RETRY' });
    const snap = actor.getSnapshot();
    expect(snap.matches('playing')).toBe(true);
    expect(snap.context.lives).toBe(3);
    expect(snap.context.position).toEqual({ x: 1, y: 1 });
    expect(snap.context.level).toBe(1);
  });
});
