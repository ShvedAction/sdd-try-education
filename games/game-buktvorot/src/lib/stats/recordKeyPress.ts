import type { LevelSessionStats, TypedEntry } from './levelSessionStats';

function appendEntry(
  stats: LevelSessionStats,
  entry: TypedEntry,
): LevelSessionStats {
  return {
    ...stats,
    typedLog: [...stats.typedLog, entry],
  };
}

export function recordCorrectKeyPress(
  stats: LevelSessionStats,
  char: string,
  atMs = Date.now(),
): LevelSessionStats {
  const entry: TypedEntry = { char, correct: true, atMs };
  return {
    ...appendEntry(stats, entry),
    moves: stats.moves + 1,
    correctKeys: stats.correctKeys + 1,
    correctStreak: stats.correctStreak + 1,
  };
}

export function recordWrongKeyPress(
  stats: LevelSessionStats,
  char: string,
  atMs = Date.now(),
): LevelSessionStats {
  const entry: TypedEntry = { char, correct: false, atMs };
  return {
    ...appendEntry(stats, entry),
    wrongKeys: stats.wrongKeys + 1,
    correctStreak: 0,
  };
}
