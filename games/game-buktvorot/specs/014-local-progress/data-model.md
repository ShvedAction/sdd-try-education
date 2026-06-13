# Data model: 014-local-progress

**Plan:** [plan.md](./plan.md)  
**Дата:** 2026-06-13

## SavedProgress (localStorage JSON)

```typescript
export const PROGRESS_STORAGE_KEY = 'buktvorot:progress:v1';

export const SAVED_PROGRESS_VERSION = 1 as const;

export interface SavedProgress {
  version: typeof SAVED_PROGRESS_VERSION;
  highestUnlockedLevel: number;
  sessionSeed: number;
}
```

### Semantics

| Field | Meaning |
|-------|---------|
| `highestUnlockedLevel` | Первый уровень, с которого игрок **может** начать после restore; после победы на N становится `N + 1` |
| `sessionSeed` | Детерминизм генерации на устройстве; перезаписывается только если не передан `GameProps.seed` |

### Defaults

```typescript
export function defaultSavedProgress(sessionSeed: number): SavedProgress {
  return {
    version: SAVED_PROGRESS_VERSION,
    highestUnlockedLevel: 1,
    sessionSeed,
  };
}
```

## Storage API (pure)

```typescript
export function loadProgress(): SavedProgress | null;
export function saveProgress(data: SavedProgress): boolean;
export function clearProgress(): void;

export function mergeUnlock(
  current: SavedProgress | null,
  completedLevel: number,
  sessionSeed: number,
): SavedProgress;
```

`mergeUnlock`: `highestUnlockedLevel = max(current?.highestUnlockedLevel ?? 1, completedLevel + 1)`.

## GameProvider integration

| Hook | Action |
|------|--------|
| mount | `saved = loadProgress()` → machine input |
| `onComplete` / `NEXT_LEVEL` | `saveProgress(mergeUnlock(...))` |
| `props.seed` | if set, use for machine; still save seed to storage on unlock |

## Machine input extension

```typescript
export interface GameMachineInput {
  sessionSeed: number;
  highestUnlockedLevel?: number; // default 1
}
```

Idle display: `level` in context = `highestUnlockedLevel` before START (UI «Уровень N»).

`START` assign:

```typescript
createLevelContext(
  context.highestUnlockedLevel ?? context.level ?? 1,
  context.sessionSeed,
  0,
  'playing',
  levelStartMessage(level),
);
```

`[ASSUMED]` After START, `context.level` = playing level (same as unlocked).

## Validation rules

1. `highestUnlockedLevel` integer ≥ 1.
2. Reject load if `version` unknown → `null`.
3. No fields beyond schema (no PII).
4. `sessionSeed` safe integer (finite).

## Relationships

```
SavedProgress
  → GameMachineInput (hydrate)
  → createLevelContext on START
  ← mergeUnlock on win / NEXT_LEVEL
```

## Testing

| Case | Expected |
|------|----------|
| empty localStorage | `loadProgress()` → null |
| corrupt JSON | null |
| save + load roundtrip | equal |
| mergeUnlock(2 completed) | highestUnlockedLevel ≥ 3 |
| localStorage throws | save returns false, no throw |

## Future (v2, not in data model v1)

```typescript
// optional extension
interface SavedProgressV2 extends SavedProgress {
  bestByLevel?: Record<number, { accuracy: number; moves: number }>;
}
```
