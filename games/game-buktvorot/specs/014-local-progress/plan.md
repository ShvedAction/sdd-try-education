# Plan: 014-local-progress (FR-006)

**Spec:** [spec.md](./spec.md)  
**Data model:** [data-model.md](./data-model.md)  
**Change:** [changes/007-local-progress](../../changes/007-local-progress/)  
**Дата:** 2026-06-13  
**Статус:** implemented

## Approach

Тонкий слой **`progressStorage`** (pure load/save/merge) + wiring в **`GameProvider`**: hydrate при mount, persist при изменении «разблокированного» уровня. Machine **не** получает новых states — только начальный `input` / assign на `START` с учётом saved progress.

Orchestrator path: если родитель передаёт `seed` / управляет прогрессом через `onProgress`, встроенный storage **не перезаписывает** внешний контроль `[ASSUMED: storage only when standalone]`.

## Constitution check

| Principle | OK |
|-----------|-----|
| Logic in lib + machine | save/load pure; persist hook thin in Provider |
| No PII | только level + seed |
| Keyboard-first | без изменений |
| Standalone | основной потребитель FR-006 |

## Phase map

```
progressTypes + progressStorage (+ tests)
  → load on GameProvider mount → patch machine input / idle context
  → save on NEXT_LEVEL (+ optional on won)
  → optional ResetProgress UI (Could)
  → stories + docs
```

## Key decisions

| Решение | Выбор | Rationale |
|---------|--------|-----------|
| Что храним | `highestUnlockedLevel`, `sessionSeed`, `version` | Минимум для FR-006; без mid-game |
| Когда save | После `NEXT_LEVEL` (+ `won` как fallback before next) | Уровень N точно пройден |
| Resume | `START` → `createLevelContext(savedLevel, savedSeed)` | Новый лабиринт, не snapshot |
| Storage key | `buktvorot:progress:v1` | Версионируемый ключ |
| Storage fail | Silent degrade | Детская игра не должна ломаться |
| ADR | **ADR-0009** local progress schema | Storage strategy |

## Files (expected)

| Action | Path |
|--------|------|
| NEW | `docs/adr/0009-local-progress-storage.md` |
| NEW | `src/lib/storage/progressTypes.ts` |
| NEW | `src/lib/storage/progressStorage.ts` |
| NEW | `src/lib/storage/progressStorage.test.ts` |
| MOD | `src/context/GameContext.tsx` — load hydrate, save on level unlock |
| MOD | `src/lib/game/createInitialContext.ts` — optional `savedProgress` param |
| MOD | `src/machines/gameMachine.ts` — `input.savedProgress` или hydrate snapshot |
| MOD | `src/types.ts` — `SavedProgress`, extend `GameProps` if needed |
| COULD | `src/components/ResetProgressButton/` |
| MOD | `GameScreenView` — показать «Уровень N» в idle из saved |
| MOD | Storybook — `GameScreen/RestoredProgress` |

## Machine / Provider flow

```mermaid
sequenceDiagram
  participant LS as localStorage
  participant GP as GameProvider
  participant M as gameMachine

  GP->>LS: loadProgress()
  LS-->>GP: SavedProgress | null
  GP->>M: input sessionSeed + highestUnlockedLevel
  Note over M: idle, level from save
  M->>M: START / KEY → playing
  M->>M: won → NEXT_LEVEL
  GP->>LS: saveProgress merged
```

### Hydrate (mount)

1. `const saved = loadProgress()`
2. `sessionSeed = props.seed ?? saved?.sessionSeed ?? DEFAULT`
3. Machine `input`: `{ sessionSeed, highestUnlockedLevel: saved?.highestUnlockedLevel ?? 1 }`
4. Idle context: `level` отображается в UI; `START` генерирует уровень `highestUnlockedLevel` `[ASSUMED: play at unlocked level, not replay L1]`

### Persist (unlock)

Триггер: переход `won` → `NEXT_LEVEL` **или** side-effect при `level` increase.

```typescript
saveProgress({
  version: 1,
  highestUnlockedLevel: nextLevel,
  sessionSeed: context.sessionSeed,
});
```

После победы на L2 без NEXT_LEVEL (закрыл вкладку): optional save on `won` with `highestUnlockedLevel = level + 1`.

## Risks

| Risk | Mitigation |
|------|------------|
| Conflict props.seed vs saved seed | `props.seed` wins if explicit |
| Stale level after curriculum cap | clamp `highestUnlockedLevel` to max level `[TBD]` |
| Multiple tabs | last-write-wins; acceptable MVP |
| Test flakiness | inject `Storage` interface or vi.stubGlobal |

## Storybook

| Story | Purpose |
|-------|---------|
| `GameScreen/RestoredLevel5` | mock localStorage → idle shows L5 |
| `GameScreen/FirstVisit` | empty storage |

## Verification

```bash
npm run typecheck && npm run test && npm run build
```

Manual: пройти L1 → NEXT_LEVEL → reload → START на L2.

## Handoff

Plan approved → `sdd-tasks` → implement.  
Не требует изменений INV-013 / maze generation.

## Out of scope (plan)

- Per-level stats leaderboard (008 v2)
- `beforeunload` flush — optional enhancement if only NEXT_LEVEL save
