export const PROGRESS_STORAGE_KEY = 'buktvorot:progress:v1';

export const SAVED_PROGRESS_VERSION = 1 as const;

export interface SavedProgress {
  version: typeof SAVED_PROGRESS_VERSION;
  highestUnlockedLevel: number;
  sessionSeed: number;
}

export function defaultSavedProgress(sessionSeed: number): SavedProgress {
  return {
    version: SAVED_PROGRESS_VERSION,
    highestUnlockedLevel: 1,
    sessionSeed,
  };
}
