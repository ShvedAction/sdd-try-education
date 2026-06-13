import type { TypedEntry } from './levelSessionStats';
import { WPM_ROLLING_WINDOW_SIZE } from './wpmConfig';

export function cpmFromWindow(entries: readonly TypedEntry[]): number | null {
  if (entries.length < 2) return null;

  const first = entries[0]!.atMs;
  const last = entries[entries.length - 1]!.atMs;
  const durationMs = last - first;
  if (durationMs <= 0) return null;

  const minutes = durationMs / 60_000;
  return entries.length / minutes;
}

export function rollingCpm(
  typedLog: readonly TypedEntry[],
  windowSize = WPM_ROLLING_WINDOW_SIZE,
): number | null {
  if (typedLog.length === 0) return null;
  return cpmFromWindow(typedLog.slice(-windowSize));
}

export function sessionCpm(typedLog: readonly TypedEntry[]): number | null {
  return cpmFromWindow(typedLog);
}

export function speedSeries(
  typedLog: readonly TypedEntry[],
  windowSize = WPM_ROLLING_WINDOW_SIZE,
): (number | null)[] {
  const series: (number | null)[] = [];
  for (let i = 0; i < typedLog.length; i++) {
    const start = Math.max(0, i - windowSize + 1);
    series.push(cpmFromWindow(typedLog.slice(start, i + 1)));
  }
  return series;
}

export function formatCpm(cpm: number | null): string {
  if (cpm === null) return '—';
  return String(Math.round(cpm));
}
