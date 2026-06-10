import { describe, expect, it } from 'vitest';
import { queueHead, shiftQueue } from './shiftQueue';

describe('shiftQueue', () => {
  it('removes head letter', () => {
    expect(shiftQueue(['Ф', 'В', 'Ф'])).toEqual(['В', 'Ф']);
  });

  it('returns empty queue unchanged', () => {
    expect(shiftQueue([])).toEqual([]);
  });

  it('reads queue head', () => {
    expect(queueHead(['Ф', 'В'])).toBe('Ф');
  });
});
