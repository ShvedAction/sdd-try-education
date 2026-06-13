export function isSegmentCompatibleWithPool(
  text: string,
  unlocked: ReadonlySet<string> | readonly string[],
): boolean {
  const pool = unlocked instanceof Set ? unlocked : new Set(unlocked);
  return [...text].every((char) => pool.has(char));
}
