import { describe, expect, it, beforeEach, vi } from 'vitest';
import {
  clearProgress,
  loadProgress,
  mergeUnlock,
  PROGRESS_STORAGE_KEY,
  saveProgress,
} from './progressStorage';
import { defaultSavedProgress } from './progressTypes';

describe('progressStorage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('returns null when empty', () => {
    expect(loadProgress()).toBeNull();
  });

  it('roundtrips save and load', () => {
    const data = { ...defaultSavedProgress(42), highestUnlockedLevel: 3 };
    expect(saveProgress(data)).toBe(true);
    expect(loadProgress()).toEqual(data);
  });

  it('mergeUnlock after level 2 win unlocks level 3', () => {
    expect(mergeUnlock(null, 2, 42).highestUnlockedLevel).toBe(3);
  });

  it('mergeUnlock keeps max progress', () => {
    const current = { ...defaultSavedProgress(1), highestUnlockedLevel: 5 };
    expect(mergeUnlock(current, 2, 1).highestUnlockedLevel).toBe(5);
  });

  it('returns null for corrupt json', () => {
    localStorage.setItem(PROGRESS_STORAGE_KEY, '{bad');
    expect(loadProgress()).toBeNull();
  });

  it('clearProgress removes key', () => {
    saveProgress(defaultSavedProgress(7));
    clearProgress();
    expect(loadProgress()).toBeNull();
  });

  it('save returns false when storage throws', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota');
    });
    expect(saveProgress(defaultSavedProgress(1))).toBe(false);
    vi.restoreAllMocks();
  });
});
