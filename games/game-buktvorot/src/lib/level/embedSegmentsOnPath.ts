import { SPACE_CHAR } from '../locale/ru/curriculum';
import { toCellKey } from '../cells/cellKey';
import type { Position } from '../../types';
import type { PathLetterPlan } from '../vocabulary/types';

/** Fix only lexicon segment cells (and spaces between segments), not path filler. */
export function embedSegmentsOnPath(
  pathCells: readonly Position[],
  plan: PathLetterPlan,
): ReadonlyMap<string, string> {
  const labels = new Map<string, string>();

  for (const seg of plan.segments) {
    for (let i = 0; i < seg.text.length; i++) {
      const index = seg.startIndex + i;
      if (index < pathCells.length) {
        labels.set(toCellKey(pathCells[index]!), seg.text[i]!);
      }
    }
  }

  for (let s = 0; s < plan.segments.length - 1; s++) {
    const seg = plan.segments[s]!;
    const spaceIndex = seg.startIndex + seg.text.length;
    if (
      spaceIndex < pathCells.length &&
      plan.letters[spaceIndex] === SPACE_CHAR
    ) {
      labels.set(toCellKey(pathCells[spaceIndex]!), SPACE_CHAR);
    }
  }

  return labels;
}
