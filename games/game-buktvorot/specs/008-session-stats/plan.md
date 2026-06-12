# Plan: 008-session-stats

**Spec:** [spec.md](./spec.md)  
**Дата:** 2026-06-12  
**Статус:** approved

## Approach

Расширить `GameMachineContext` полями уровня (`startPosition`, `shortestPath`, `stats`) без новых machine events. Вынести чистые функции в `src/lib/stats/` и `src/lib/game/createRetryContext.ts`. UI — два тонких компонента (`TypedTrail`, `LevelStatsPanel`).

## Phase map

```
lib/constants (MAX_LIVES)
  → lib/stats (types, emptyStats, recordKeyPress, applyStreakBonus)
  → createLevelContext / createRetryContext
  → applyKeyPressOutcome + gameMachine RETRY fix
  → TypedTrail + LevelStatsPanel + GameScreenView
  → tests + stories
```

## Key decisions

| Решение | Выбор |
|---------|--------|
| RETRY | `createRetryContext` — no `generateLevel`, `retrySalt` unchanged |
| Lives | `MAX_LIVES=5`, `STREAK_FOR_LIFE=5` |
| Stats on win | Panel only; WPM `[COULD]` later |
| `shortestPath` | From `generateLevel` return, stored once per level |

## Files (expected)

| Action | Path |
|--------|------|
| NEW | `src/lib/game/livesConfig.ts` |
| NEW | `src/lib/stats/levelSessionStats.ts` |
| NEW | `src/lib/stats/recordKeyPress.ts` |
| NEW | `src/lib/game/createRetryContext.ts` |
| MOD | `src/lib/game/createLevelContext.ts` |
| MOD | `src/lib/game/applyKeyPressOutcome.ts` |
| MOD | `src/machines/gameMachine.ts` |
| NEW | `src/components/TypedTrail/` |
| NEW | `src/components/LevelStatsPanel/` |
| MOD | `src/components/GameScreen/GameScreenView.tsx` |
| MOD | `src/components/LevelCompletePanel/` |
| MOD | `src/components/LivesIndicator/LivesIndicator.tsx` |
| MOD | `src/types.ts` |

## Risks

- **Streak + wrong during inputBlocked:** streak сбрасывается на wrong до перехода в lost — OK.
- **Idle start via key:** первое нажатие должно инициализировать stats так же, как START (уже через `playingContextFromIdle`).

## Verification

```bash
npm run typecheck && npm run test && npm run build
```

Storybook: `TypedTrail`, `LevelStatsPanel`, `GameScreen/LevelCompleteWithStats`.
