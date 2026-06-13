import {
  PROGRESS_STORAGE_KEY,
  SAVED_PROGRESS_VERSION,
  type SavedProgress,
} from './progressTypes';

function isValidSavedProgress(value: unknown): value is SavedProgress {
  if (!value || typeof value !== 'object') return false;
  const record = value as Record<string, unknown>;
  return (
    record.version === SAVED_PROGRESS_VERSION &&
    typeof record.highestUnlockedLevel === 'number' &&
    Number.isFinite(record.highestUnlockedLevel) &&
    record.highestUnlockedLevel >= 1 &&
    typeof record.sessionSeed === 'number' &&
    Number.isFinite(record.sessionSeed)
  );
}

function getStorage(): Storage | null {
  try {
    return globalThis.localStorage;
  } catch {
    return null;
  }
}

export function loadProgress(): SavedProgress | null {
  const storage = getStorage();
  if (!storage) return null;

  try {
    const raw = storage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isValidSavedProgress(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveProgress(data: SavedProgress): boolean {
  const storage = getStorage();
  if (!storage) return false;

  try {
    storage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function clearProgress(): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.removeItem(PROGRESS_STORAGE_KEY);
  } catch {
    // silent
  }
}

export function mergeUnlock(
  current: SavedProgress | null,
  completedLevel: number,
  sessionSeed: number,
): SavedProgress {
  const nextUnlocked = Math.max(current?.highestUnlockedLevel ?? 1, completedLevel + 1);
  return {
    version: SAVED_PROGRESS_VERSION,
    highestUnlockedLevel: nextUnlocked,
    sessionSeed,
  };
}

export function savedProgressFromUnlock(
  completedLevel: number,
  sessionSeed: number,
): SavedProgress {
  return mergeUnlock(null, completedLevel, sessionSeed);
}

export { PROGRESS_STORAGE_KEY } from './progressTypes';
