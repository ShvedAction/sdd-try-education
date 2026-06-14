/** Tunables for path segment layout (spec 015). */
export const MAX_SEGMENT_PICK_ATTEMPTS = 48;

/** First segment always at player start (path index 0). */
export const ANCHOR_FIRST_SEGMENT_AT_START = true;

export function targetSegmentCounts(level: number, pathLength: number): number[] {
  const counts: number[] = [];
  const maxByLevel = level <= 3 ? 4 : level <= 6 ? 3 : 2;

  if (pathLength >= 16 && maxByLevel >= 4) counts.push(4);
  if (pathLength >= 12 && maxByLevel >= 3) counts.push(3);
  if (pathLength >= 8 && maxByLevel >= 2) counts.push(2);
  counts.push(1);

  return counts;
}

export function minPathForSegmentCount(count: number): number {
  if (count <= 1) return 3;
  // 2 segments (3+3) + 1 space + 2 fillers (lead/trail min 0) = 8
  return count * 3 + (count - 1) + Math.max(0, count - 1);
}
