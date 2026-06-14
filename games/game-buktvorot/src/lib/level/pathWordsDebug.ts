import { toCellKey } from '../cells/cellKey';
import { embedSegmentsOnPath } from './embedSegmentsOnPath';
import type { GeneratedLevel } from './generateLevel';
import { shortestPathCells } from '../maze/hasPath';
import { SPACE_CHAR } from '../locale/ru/curriculum';
import type { PathSegment } from '../vocabulary/types';

export interface PathWordsDebugInfo {
  pathLength: number;
  pathString: string;
  pathStringSpaced: string;
  hasPlan: boolean;
  segments: readonly PathSegment[];
  segmentCellKeys: ReadonlySet<string>;
  pathCellKeys: ReadonlySet<string>;
  spaceIndicesOnPath: number[];
}

function formatChar(char: string): string {
  return char === SPACE_CHAR ? '␠' : char;
}

export function analyzePathWords(level: GeneratedLevel): PathWordsDebugInfo | null {
  const path = shortestPathCells(level.grid, level.start, level.finish);
  if (!path) return null;

  const chars = path.map((cell) => level.cellLabels.get(toCellKey(cell)) ?? '?');
  const pathString = chars.map(formatChar).join('');
  const pathStringSpaced = chars.map(formatChar).join(' ');

  const pathCellKeys = new Set(path.map((c) => toCellKey(c)));
  const segmentCellKeys = new Set<string>();

  if (level.pathLetterPlan) {
    const fixed = embedSegmentsOnPath(path, level.pathLetterPlan);
    for (const key of fixed.keys()) segmentCellKeys.add(key);
  }

  const spaceIndicesOnPath: number[] = [];
  chars.forEach((ch, i) => {
    if (ch === SPACE_CHAR) spaceIndicesOnPath.push(i);
  });

  return {
    pathLength: path.length,
    pathString,
    pathStringSpaced,
    hasPlan: Boolean(level.pathLetterPlan),
    segments: level.pathLetterPlan?.segments ?? [],
    segmentCellKeys,
    pathCellKeys,
    spaceIndicesOnPath,
  };
}
