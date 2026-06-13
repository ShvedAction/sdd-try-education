export interface TypedEntry {
  char: string;
  correct: boolean;
  atMs: number;
}

export interface LevelSessionStats {
  moves: number;
  correctKeys: number;
  wrongKeys: number;
  correctStreak: number;
  typedLog: readonly TypedEntry[];
}

export function emptyLevelSessionStats(): LevelSessionStats {
  return {
    moves: 0,
    correctKeys: 0,
    wrongKeys: 0,
    correctStreak: 0,
    typedLog: [],
  };
}

export function accuracy(stats: LevelSessionStats): number {
  const total = stats.correctKeys + stats.wrongKeys;
  if (total === 0) return 1;
  return stats.correctKeys / total;
}

export function excessSteps(stats: LevelSessionStats, shortestPath: number): number {
  return Math.max(0, stats.moves - shortestPath);
}

export function formatAccuracyPercent(stats: LevelSessionStats): string {
  return `${Math.round(accuracy(stats) * 100)}%`;
}
