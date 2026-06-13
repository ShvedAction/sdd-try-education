import { describe, expect, it } from 'vitest';
import {
  cpmFromWindow,
  rollingCpm,
  sessionCpm,
  speedSeries,
} from './computeTypingSpeed';
import type { TypedEntry } from './levelSessionStats';

function entries(intervalMs: number, count: number, startMs = 0): TypedEntry[] {
  return Array.from({ length: count }, (_, i) => ({
    char: 'а',
    correct: true,
    atMs: startMs + i * intervalMs,
  }));
}

describe('computeTypingSpeed', () => {
  it('returns null for fewer than 2 entries', () => {
    expect(cpmFromWindow([])).toBeNull();
    expect(cpmFromWindow([{ char: 'а', correct: true, atMs: 0 }])).toBeNull();
  });

  it('computes CPM from window duration', () => {
    // 10 keys in 9s → 10 / (9/60) ≈ 66.7
    const log = entries(1000, 10);
    expect(cpmFromWindow(log)).toBeCloseTo(66.67, 1);
  });

  it('rollingCpm uses last N symbols', () => {
    const slow = entries(2000, 5, 0);
    const fast = entries(200, 5, 10_000);
    const log = [...slow, ...fast];
    const rolling = rollingCpm(log, 5);
    const session = sessionCpm(log);
    expect(rolling).toBeCloseTo(375, 0);
    expect(session).not.toBe(rolling);
  });

  it('speedSeries grows with typed log', () => {
    const log = entries(1000, 4);
    const series = speedSeries(log, 3);
    expect(series[0]).toBeNull();
    expect(series[1]).toBeCloseTo(120, 0);
    expect(series[2]).toBeCloseTo(90, 0);
    expect(series[3]).toBeCloseTo(90, 0);
  });
});
