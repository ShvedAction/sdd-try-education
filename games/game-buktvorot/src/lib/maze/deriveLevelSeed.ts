export function deriveLevelSeed(sessionSeed: number, level: number): number {
  return sessionSeed * 1009 + level * 9176;
}
