# Data model: Finish

**Plan:** [plan.md](./plan.md)  
**Дата:** 2026-06-09

## Context extensions (`GameMachineContext`)

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| `level` | `number` | ≥1, integer | Текущий уровень; +1 после `NEXT_LEVEL` |
| `finishPosition` | `Position` | = `CORE_LOOP_FINISH` | Цель уровня; immutable в сессии |

Остальные поля — без изменений (spec 001).

## Events

```typescript
type GameMachineEvent =
  | { type: 'START' }
  | { type: 'KEY_PRESSED'; char: string }
  | { type: 'RETRY' }
  | { type: 'NEXT_LEVEL' };  // new
```

## State: `won`

| Property | Value |
|----------|-------|
| `type` | interactive (не `final`) |
| `on.NEXT_LEVEL` | → `playing` |
| `on.KEY_PRESSED` | ignore |

### Context при входе в `won`

| Field | Value |
|-------|-------|
| `position` | `finishPosition` |
| `message` | `WIN_MESSAGE` («Отлично! Ты дошёл до звезды!») |
| `status` | `'won'` |
| `lives` | без изменений |
| `level` | пройденный уровень (до NEXT_LEVEL) |
| `queues` | сдвинуты (последний ход учтён) |

## `NEXT_LEVEL` assign

| Field | After |
|-------|-------|
| `level` | `context.level + 1` |
| `lives` | 3 |
| `position` | `CORE_LOOP_START` |
| `queues` | `INITIAL_QUEUES` (копия) |
| `refillCursors` | `{0,0,0,0}` |
| `message` | `Уровень ${level}` |
| `status` | `'playing'` |
| `bumpDirection` | `null` |

## `RETRY` (lost) — уточнение

| Field | After |
|-------|-------|
| `level` | 1 `[ASSUMED]` полный рестарт |
| остальное | как `createInitialContext('playing')` |

## `START` (idle)

| Field | After |
|-------|-------|
| `level` | 1 |

## Pure functions

| Function | Signature | Returns |
|----------|-----------|---------|
| `isAtFinish` | `(position, finish) => boolean` | координаты равны |
| `shouldWinAfterMove` | alias `isAtFinish` | |
| `createLevelContext` | `(level, status, message?) => GameMachineContext` | полный context |

## UI model (`GameContextValue`)

| Field | Source |
|-------|--------|
| `level` | `context.level` |
| `sendNextLevel` | `send({ type: 'NEXT_LEVEL' })` |

## Orchestrator callbacks

| Callback | When | Payload |
|----------|------|---------|
| `onProgress` | `lives` или `level` изменились | `{ level, lives }` |
| `onComplete` | вход в `won` (once per win) | `{ completed: true, level }` |

## Validation rules

1. Победа только после `move`, не при `bump` / `wrong`.
2. Старт `(1,1)` ≠ финиш `(5,5)` — нет мгновенной победы.
3. `NEXT_LEVEL` только из `won`.
4. `onComplete` не вызывается при `NEXT_LEVEL` или `RETRY`.

## Relationships

- `level` 1→N за сессию через цепочку побед
- `finishPosition` ∈ `grid` на клетке `floor`
- `LevelCompletePanel` ← derives from `status === 'won'`, `lives`, `level`, `message`
