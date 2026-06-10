import type { Direction } from '../../types';
import type { ResolveKeyPressType } from './resolveKeyPress';

const DIRECTION_LABEL: Record<Direction, string> = {
  up: 'вверх',
  down: 'вниз',
  left: 'влево',
  right: 'вправо',
};

export function formatKeyFeedback(
  char: string,
  type: ResolveKeyPressType,
  direction?: Direction,
): string {
  switch (type) {
    case 'move':
      return direction
        ? `«${char}» → ${DIRECTION_LABEL[direction]}`
        : `«${char}» — шаг`;
    case 'bump':
      return direction
        ? `«${char}» — стена ${DIRECTION_LABEL[direction]}`
        : `«${char}» — стена`;
    case 'wrong':
      return `«${char}» — попробуй букву с карты`;
    case 'ignore':
      return '';
  }
}
