import { describe, expect, it } from 'vitest';
import { formatKeyFeedback } from './formatKeyFeedback';

describe('formatKeyFeedback', () => {
  it('formats move', () => {
    expect(formatKeyFeedback('А', 'move')).toBe('«А» — шаг');
  });

  it('formats space move', () => {
    expect(formatKeyFeedback(' ', 'move')).toBe('Пробел — шаг');
  });

  it('formats wrong', () => {
    expect(formatKeyFeedback('Я', 'wrong')).toBe('«Я» — попробуй букву на соседней клетке');
  });
});
