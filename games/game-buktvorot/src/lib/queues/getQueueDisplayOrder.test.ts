import { describe, expect, it } from 'vitest';
import { getQueueDisplayOrder } from './getQueueDisplayOrder';

describe('getQueueDisplayOrder', () => {
  const queue = ['Ф', 'В', 'Е'];

  it('reverses up so head is nearest center', () => {
    expect(getQueueDisplayOrder('up', queue)).toEqual(['Е', 'В', 'Ф']);
    expect(getQueueDisplayOrder('up', queue).at(-1)).toBe('Ф');
  });

  it('reverses left so head is nearest center', () => {
    expect(getQueueDisplayOrder('left', queue).at(-1)).toBe('Ф');
  });

  it('keeps down and right with head nearest center', () => {
    expect(getQueueDisplayOrder('down', queue)[0]).toBe('Ф');
    expect(getQueueDisplayOrder('right', queue)[0]).toBe('Ф');
  });
});
