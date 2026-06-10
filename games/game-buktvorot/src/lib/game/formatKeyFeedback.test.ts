import { describe, expect, it } from 'vitest';
import { formatKeyFeedback } from './formatKeyFeedback';

describe('formatKeyFeedback', () => {
  it('formats move with direction', () => {
    expect(formatKeyFeedback('А', 'move', 'right')).toBe('«А» → вправо');
  });

  it('formats bump', () => {
    expect(formatKeyFeedback('Ф', 'bump', 'up')).toBe('«Ф» — стена вверх');
  });

  it('formats wrong', () => {
    expect(formatKeyFeedback('Я', 'wrong')).toBe('«Я» — попробуй букву с карты');
  });
});
