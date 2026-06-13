import { describe, expect, it } from 'vitest';
import { computeCameraOffset } from './computeCameraOffset';
import { computeFinishIndicator } from './computeFinishIndicator';

describe('computeCameraOffset', () => {
  it('centers player when world is larger than viewport', () => {
    const viewport = { width: 400, height: 300 };
    const offset = computeCameraOffset(viewport, { x: 5, y: 5 }, 15, 15, 52);
    expect(offset.x).toBeLessThanOrEqual(0);
    expect(offset.y).toBeLessThanOrEqual(0);
  });
});

describe('computeFinishIndicator', () => {
  it('hides when finish is on screen', () => {
    const viewport = { width: 400, height: 300 };
    const camera = { x: 0, y: 0 };
    const state = computeFinishIndicator(
      viewport,
      { x: 1, y: 1 },
      { x: 2, y: 2 },
      7,
      7,
      52,
      camera,
      14,
    );
    expect(state.visible).toBe(false);
  });

  it('shows when finish is far from viewport', () => {
    const viewport = { width: 400, height: 300 };
    const camera = computeCameraOffset(viewport, { x: 1, y: 1 }, 15, 15, 52);
    const state = computeFinishIndicator(
      viewport,
      { x: 1, y: 1 },
      { x: 13, y: 13 },
      15,
      15,
      52,
      camera,
      14,
    );
    expect(state.visible).toBe(true);
    expect(state.ariaLabel).toMatch(/Финиш/);
  });
});
