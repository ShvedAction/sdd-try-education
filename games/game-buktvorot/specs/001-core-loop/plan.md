# Plan: Core loop — очереди, движение, жизни, стена

**Spec:** [spec.md](./spec.md)  
**Дата:** 2026-06-09  
**Статус:** approved

## Constitution check

- [x] Логика в `gameMachine` + pure functions (`docs/sdd/constitution.md` §2)
- [x] Storybook: все states из spec → конкретные stories ниже
- [x] Standalone: без orchestrator, `npm run dev|test|storybook`
- [x] Keyboard ЙЦУКЕН через `mapKeyToChar`
- [x] Ободряющий `lost`, без «проиграл»
- [x] Новых npm-зависимостей нет → ADR не требуется

## Technical approach

Реализовать core loop слоями снизу вверх:

1. **Fixture maze** — статическая сетка `7×7`, старт/финиш, без `generateMaze`.
2. **Queue ops** — правило межочередности, refill, инвариант уникальных голов.
3. **`resolveKeyPress`** — единая точка решения: `move | bump | wrong | ignore`.
4. **`gameMachine`** — расширить context, wired transitions, `after` для блока и bump.
5. **UI** — `MazeView` рендерит grid + позицию; `GameContext` — клавиатура с guard по state и `e.repeat`.

Machine вызывает pure functions в `assign` / guards; React только отображает context.

### Поток `KEY_PRESSED` (playing)

```
mapKeyToChar → char | ignore
resolveKeyPress(char, queues, position, grid)
  ├─ ignore     → no-op
  ├─ wrong      → lives--, inputBlocked 1s | lost
  ├─ bump       → bumpDirection, after 300ms → null
  └─ move       → position += 1, shiftQueueWithRefill(direction)
```

### Refill букв

- `letterPool` + **курсоры** по направлениям в fixture (`refillSequences`).
- `pickNextLetter(queues, direction, pool, cursor)` → первая буква из последовательности, проходящая `canAppendLetter`; курсор сдвигается.
- Fallback: если в последовательности нет подходящей — пройти весь `letterPool` (заготовлен так, чтобы не зациклиться на MVP).

### Клавиатура (GameContext)

| State | KEY_PRESSED |
|-------|-------------|
| `idle` | игнор (кроме UI «Старт») |
| `playing` | обработка |
| `inputBlocked` | игнор (EDGE-001) |
| `lost` | игнор (EDGE-002); RETRY только кнопка |
| `won` | out of scope |

Дополнительно: `if (e.repeat) return` (EDGE-005).

## File changes

### New files

| Path | Purpose |
|------|---------|
| `src/lib/maze/fixtures/coreLoopMaze.ts` | Grid 7×7, start `(1,1)`, finish `(5,5)`, wall над стартом |
| `src/lib/maze/fixtures/coreLoopQueues.ts` | `INITIAL_QUEUES`, `REFILL_SEQUENCES`, `LETTER_POOL` |
| `src/lib/queues/getQueueHeads.ts` | Головы → `DirectionQueues` для подсказок |
| `src/lib/queues/crossQueueRule.ts` | `getLettersInOtherQueues`, `canAppendLetter`, `assertUniqueHeads` |
| `src/lib/queues/shiftQueueWithRefill.ts` | Сдвиг + append с валидацией |
| `src/lib/queues/pickNextLetter.ts` | Выбор буквы из pool/sequence по REQ-011 |
| `src/lib/game/resolveKeyPress.ts` | Разбор нажатия → исход |
| `src/lib/queues/crossQueueRule.test.ts` | INV-001, canAppendLetter |
| `src/lib/queues/shiftQueueWithRefill.test.ts` | Refill, длина 3 |
| `src/lib/queues/pickNextLetter.test.ts` | Курсор, запрет дубликатов |
| `src/lib/game/resolveKeyPress.test.ts` | move/bump/wrong/ignore |
| `src/machines/gameMachine.test.ts` | Transitions, fake timers |
| `src/lib/game/createInitialContext.ts` | Старт/RETRY: lives, position, queues, cursors |

### Modified files

| Path | Change |
|------|--------|
| `src/machines/gameMachine.ts` | Полный context, guards/actions, `BUMP_END`, `INPUT_UNBLOCKED`, lost transition |
| `src/types.ts` | `RefillCursors`, расширить `GameContextValue` (position, bumpDirection, grid) |
| `src/context/GameContext.tsx` | KEY в `playing` only; `e.repeat`; проброс position/bump/grid |
| `src/components/MazeView/MazeView.tsx` | Рендер grid из props, позиция персонажа, убрать scaffold-текст |
| `src/components/MazeView/MazeView.stories.tsx` | `Playing`, `BumpUp/Right/Down/Left` с mock grid |
| `src/components/ControlMap/ControlMap.stories.tsx` | `Default`, `InputBlocked` |
| `src/components/LivesIndicator/LivesIndicator.stories.tsx` | `Lives3`…`Lives0` |
| `src/components/GameScreen/GameScreen.stories.tsx` | `Idle`, `Playing`, `InputBlocked`, `LostEncouragement` |
| `src/components/GameScreen/GameScreen.tsx` | Передать grid/position/bump в MazeView |
| `docs/sdd/architecture.md` | Fixture для spec 001, новые модули `lib/game`, `lib/queues` |

### Unchanged (reuse)

| Path | Note |
|------|------|
| `src/lib/queues/shiftQueue.ts` | Низкоуровневый slice |
| `src/lib/maze/collision.ts` | `canMove`, `nextPosition` |
| `src/lib/keyboard/mapKeyToChar.ts` | ЙЦУКЕН |

## Data model

См. [data-model.md](./data-model.md)

## State machine (XState v5)

```
                    START
idle ──────────────────────────► playing
                                  │
          ┌───────────────────────┼───────────────────────┐
          │ KEY wrong             │ KEY move/bump         │
          ▼                       ▼                       │
    inputBlocked ◄── lives>0      │ bump: bumpDirection   │
          │ after 1000            │ after 300 → null      │
          ▼                       │                       │
       playing ◄──────────────────┘                       │
          │ KEY wrong, lives=0                            │
          ▼                                               │
        lost ──RETRY──► playing (reset fixture state)     │
```

**Events:** `START`, `KEY_PRESSED`, `RETRY`, `INPUT_UNBLOCKED` (internal after 1000), `BUMP_END` (internal after 300).

**Guards (pure):**

- `isWrongKey` — `resolveKeyPress.type === 'wrong'`
- `isBump` — `type === 'bump'`
- `isMove` — `type === 'move'`
- `hasLives` — `lives > 0` после wrong

**Assign:** вычисления через `resolveKeyPress` + `shiftQueueWithRefill` + `pickNextLetter`; не дублировать правила в UI.

## Storybook mapping

| Spec story | File | Mock data source |
|------------|------|------------------|
| ControlMap `Default` | `ControlMap.stories.tsx` | `INITIAL_QUEUES` из fixture |
| ControlMap `InputBlocked` | same | `inputBlocked={true}` |
| MazeView `Playing` | `MazeView.stories.tsx` | `coreLoopMaze`, start position |
| MazeView `Bump*` | same | `bumpDirection` prop |
| LivesIndicator `Lives0`…`3` | `LivesIndicator.stories.tsx` | prop `lives` |
| GameScreen `Idle` | `GameScreen.stories.tsx` | mock provider / decorator |
| GameScreen `Playing` | same | playing context |
| GameScreen `InputBlocked` | same | blocked |
| GameScreen `LostEncouragement` | same | lost + message |

Decorator: `GameStoryDecorator` в `src/test/GameStoryDecorator.tsx` — обёртка с фиксированным context без machine (для изоляции UI).

## ADR triggers

| Решение | ADR needed? |
|---------|-------------|
| XState для логики | Нет — ADR-0002 |
| Fixture maze вместо procedural для spec 001 | Нет — временно в scope spec; procedural остаётся ADR-0003 / US-006 |
| Новые пакеты | Нет |
| Cross-queue letter rule | Нет — доменное правило в spec + pure functions |

## Implementation order (для sdd-tasks)

1. Fixture: `coreLoopMaze.ts`, `coreLoopQueues.ts`, `createInitialContext.ts`
2. Queue layer: `crossQueueRule` → `pickNextLetter` → `shiftQueueWithRefill` + tests
3. `resolveKeyPress` + tests
4. `gameMachine` + `gameMachine.test.ts` (fake timers)
5. `GameContext` keyboard guards
6. `MazeView` grid render
7. Stories + GameScreen wiring
8. `architecture.md` sync

## Validation commands

```bash
cd games/game-buktvorot
npm run typecheck
npm run lint
npm run test
npm run storybook
npm run build
```

## Risks

| Risk | Mitigation |
|------|------------|
| `letterPool` исчерпывается при строгом правиле | Заготовить pool ≥12 уникальных букв + per-direction sequences в fixture; тест на 20 сдвигов |
| Дублирование логики machine vs `resolveKeyPress` | Machine только оркестрирует результат `resolveKeyPress`; один source of truth |
| `status` в context дублирует machine state | Синхронизировать в `assign` на каждом transition; UI читает `state.matches` или context — выбрать одно в tasks (предпочтение: `state.matches` в provider, context.status для stories mock) |
| MazeView без grid до шага 6 | Stories используют mock grid сразу |

## Handoff

Approved plan → **sdd-tasks** → implement
