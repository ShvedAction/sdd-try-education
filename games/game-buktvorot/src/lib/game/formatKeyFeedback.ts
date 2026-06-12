import type { ResolveCellKeyPressType } from './resolveCellKeyPress';

export function formatKeyFeedback(char: string, type: ResolveCellKeyPressType): string {
  switch (type) {
    case 'move':
      return char === ' ' ? 'Пробел — шаг' : `«${char}» — шаг`;
    case 'wrong':
      return char === ' '
        ? 'Пробел — попробуй соседнюю клетку'
        : `«${char}» — попробуй букву на соседней клетке`;
    case 'ignore':
      return '';
  }
}
