# Spec: Finish — финиш, победа, следующий уровень

**ID:** 002-finish  
**PRD ref:** Epic 1 — US-004; FR-001 (частично — завершение сессии уровня)  
**Зависит от:** `specs/001-core-loop` (approved)  
**Дата:** 2026-06-09  
**Статус:** approved

## Overview

Добавить завершение уровня: когда персонаж **входит** на клетку финиша (звезда) после верного хода, игра переходит в состояние `won`, показывается ободряющий экран победы и возможность начать следующий заход. Логика определения финиша — pure function + переход в `gameMachine`; UI — экран/панель победы в `GameScreen`.

Пока **тот же fixture-лабиринт** из spec 001; смена сетки при «следующем уровне» — в spec 006 (процедурная генерация). Счётчик уровня увеличивается, maze не меняется.

## User stories (в scope)

### US-004: Финиш

**Как** ученик 7–9 лет, **я хочу** дойти до звезды, **чтобы** почувствовать завершение уровня и похвалу.

## Requirements

### Functional

| ID | Given | When | Then |
|----|-------|------|------|
| REQ-001 | `playing`, персонаж не на финише | Верный ход сдвигает на клетку `finishPosition` | `position` = финиш; переход в `won`; очередь направления хода сдвинута (как обычный move) |
| REQ-002 | `won` | Экран отрисован | Сообщение ободряющее (напр. «Отлично! Ты дошёл до звезды!»); видны оставшиеся жизни; номер пройденного уровня |
| REQ-003 | `won` | Игрок нажимает «Дальше» / `NEXT_LEVEL` | `level += 1`; сброс позиции, очередей, жизней (=3), курсоров refill как при старте; `playing`; сообщение «Уровень N» |
| REQ-004 | `won` | Ввод с клавиатуры | Игнорировать (как в `idle`/`lost` без retry) |
| REQ-005 | `playing` | `onComplete` передан в `GameProps` | Вызов `onComplete({ completed: true, level })` **один раз** при входе в `won` |
| REQ-006 | `playing` | `onProgress` передан | При входе в `won` последний `onProgress` отражает `lives` и `level` |

### Edge cases

| ID | Сценарий | Ожидаемое поведение |
|----|----------|---------------------|
| EDGE-001 | Победа с 1 жизнью | `won`, жизни = 1 на экране, тон похвалы тот же |
| EDGE-002 | Победа с 3 жизнями | `won`, без дополнительного бонуса на MVP |
| EDGE-003 | `KEY_PRESSED` в `won` | Игнор |
| EDGE-004 | `NEXT_LEVEL` из `playing` / `lost` | Игнор; только из UI в `won` |
| EDGE-005 | Финиш = пол (`floor`) | `canMove` разрешает шаг; победа после move, не при старте на финише (старт ≠ финиш) |
| EDGE-006 | Bump у стены рядом с финишем | Без победы; позиция не на финише |

### Observable UI

| Поле / элемент | Назначение |
|----------------|------------|
| `level` | Номер текущего уровня (1-based), +1 после `NEXT_LEVEL` |
| `finishPosition` | Из fixture; константа для проверки |
| `message` | В `won` — текст победы |
| Кнопка «Дальше» | Только в `won`; `sendNextLevel()` |

## Pure functions (контракт)

| Function | Ответственность |
|----------|-----------------|
| `isAtFinish(position, finishPosition)` | `boolean` — координаты совпали |
| `shouldWinAfterMove(newPosition, finishPosition)` | alias / обёртка для REQ-001 |

Интеграция: после успешного `move` в machine — если `shouldWinAfterMove` → target `won`, иначе остаться в `playing`.

Unit tests: `isAtFinish`, machine transition playing→won, won→playing (NEXT_LEVEL).

## Machine states (дополнение к 001)

```
playing ──move onto finish──► won
won ──NEXT_LEVEL──► playing (level++, reset level state)
```

**События (новые):** `NEXT_LEVEL`

**Context (новые поля):**

| Field | Type | Description |
|-------|------|-------------|
| `level` | `number` | ≥1, default 1 |
| `finishPosition` | `Position` | Из fixture |

## Fixture

Использовать `CORE_LOOP_FINISH` `(5, 5)` из `coreLoopMaze.ts`. Путь от старта до финиша проходим (ручная проверка / тест BFS в fixture test `[ASSUMED]`).

## Out of scope

- US-006: новый лабиринт при `NEXT_LEVEL` (другой seed/grid)
- FR-006: сохранение прогресса в localStorage
- FR-007: звук победы
- Confetti, анимация звезды, таймер
- Рейтинг / звёзды за жизни
- Кнопка «Ещё раз» на том же уровне без инкремента `[TBD]` — при необходимости в changes/
- QWERTY

## Storybook stories (required)

| Component / Scenario | Story file | States / names |
|---------------------|------------|----------------|
| `LevelCompletePanel` | `LevelCompletePanel.stories.tsx` | `Default`, `OneLifeLeft` |
| `GameScreen` | `GameScreen.stories.tsx` | `LevelComplete`, `WonThenNext` (mock) |
| `MazeView` | `MazeView.stories.tsx` | `AtFinish` — персонаж на звезде (визуал, без machine) |

Stories — mock props / `GameScreenView`; CSS Modules по ADR-0005.

## Non-goals

- Мультиуровневая кампания с картой мира
- Социальный шаринг результата

## Assumptions

- `[ASSUMED]` Одна кнопка «Дальше» → `NEXT_LEVEL` (без отдельного replay того же уровня)
- `[ASSUMED]` При `NEXT_LEVEL` maze тот же fixture; меняется только `level` в UI и callbacks
- `[ASSUMED]` `onComplete` вызывается при каждой победе (повторно на уровне 2, 3…)
- `[ASSUMED]` Сообщение победы: «Отлично! Ты дошёл до звезды!»
- `[TBD]` Показывать ли номер уровня в header во время `playing`

## Constitution compliance

- [x] Логика в machine + `isAtFinish`
- [x] Ободряющий тон (не «выиграл», а «отлично»)
- [x] Storybook states перечислены
- [x] `onComplete` / `GameProps` — готовность к orchestrator

## Verification (DoD)

```bash
npm run typecheck
npm run test    # + isAtFinish.test.ts, gameMachine won transitions
npm run lint
npm run storybook  # LevelComplete, GameScreen LevelComplete
```

## Handoff

Approved → **sdd-plan** → **sdd-tasks** → implement
