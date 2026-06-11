# Spec: Procedural maze — генерация уровня

**ID:** 006-procedural-maze  
**PRD ref:** Epic 2 — US-006; FR-005  
**ADR ref:** ADR-0003  
**Зависит от:** `specs/001-core-loop`, `specs/002-finish` (approved)  
**Дата:** 2026-06-09  
**Статус:** approved

## Overview

Заменить фиксированный fixture-лабиринт на **процедурную генерацию** по seed: каждый `START` и `NEXT_LEVEL` получает новую проходимую сетку со стартом и финишем. `generateMaze` — pure function с post-validation (BFS). Fixture `coreLoopMaze` остаётся для unit-тестов core loop.

## User stories (в scope)

### US-006: Генерация уровня

**Как** система, **я хочу** генерировать проходимый лабиринт, **чтобы** каждый заход был новым.

## Requirements

### Functional

| ID | Given | When | Then |
|----|-------|------|------|
| REQ-001 | `seed`, `level`, `minPathLength` | `generateMaze(seed, { minPathLength })` | `{ grid, start, finish }`; путь существует **и** `shortestPathLength >= minPathLength` |
| REQ-001b | Уровень N | `minPathLength` | `getMinPathLength(N) = 12 + N * 2` `[ASSUMED]` |
| REQ-002 | `START` / `NEXT_LEVEL` | Создание level context | `grid`, `position=start`, `finishPosition=finish` из генератора, не fixture |
| REQ-003 | `GameProps.seed` передан | Начало сессии | Session seed = prop; иначе default `42` `[ASSUMED]` |
| REQ-004 | Уровень N | Вычисление seed уровня | `levelSeed = deriveLevelSeed(sessionSeed, N)` — детерминировано |
| REQ-005 | Сгенерированный grid | Рендер `MazeView` | Стены и пол визуально различимы (существующие стили) |
| REQ-006 | `level` увеличился | `NEXT_LEVEL` | Новый grid (другой `levelSeed`), старт/финиш обновлены |
| REQ-007 | Генерация не удалась за K попыток | Retry с `seed+1` | `[ASSUMED]` max 5 retries, затем fallback seed offset |

### Non-functional

| ID | Given | When | Then |
|----|-------|------|------|
| NFR-001 | 100 случайных seeds | unit test | ∀ pass BFS **и** min path length |
| NFR-002 | Размер MVP | default | 15×15 `[ASSUMED]` (ADR-0003) |

### Edge cases

| ID | Сценарий | Ожидаемое поведение |
|----|----------|---------------------|
| EDGE-001 | Тот же sessionSeed + level | Идентичный grid (детерминизм) |
| EDGE-002 | Разные level при том же sessionSeed | Разные grid (с высокой вероятностью) |
| EDGE-003 | `RETRY` после lost | Новый grid для того же level `[ASSUMED]` — `deriveLevelSeed(sessionSeed, level) + retrySalt` или regen с тем же levelSeed |
| EDGE-004 | Старт ≠ финиш | Всегда после генерации |

### Pure functions

| Function | Ответственность |
|----------|-----------------|
| `generateMaze(seed, options)` | Grid + start + finish; валидация пути и длины |
| `getMinPathLength(level)` | Порог кратчайшего пути для уровня |
| `deriveLevelSeed(sessionSeed, level)` | Число для PRNG |
| `hasPath(grid, start, finish)` | BFS, boolean |
| `shortestPathLength(grid, start, finish)` | BFS, число шагов или `null` |
| `createSeededRandom(seed)` | PRNG для backtracker |

## Machine / context

| Field | Change |
|-------|--------|
| `sessionSeed` | number в context |
| `grid`, `position`, `finishPosition` | из `generateMaze` |

`createLevelContext(level, …)` принимает `sessionSeed`, генерирует maze.

## Out of scope

- FR-006 localStorage
- Усложнение **размера** сетки с level `[TBD]` ADR-0003
- Ручные JSON-уровни
- Доп. метрики сложности (ветвление, тупики) — не только длина пути

## Storybook stories (required)

| Component | Story file | States |
|-----------|------------|--------|
| `MazeView` | `MazeView.stories.tsx` | `GeneratedMaze` (seed 12345) |
| `GameScreen` | `GameScreen.stories.tsx` | `ProceduralPlaying` (mock grid from generator) |
| `MazeGeneratorPlayground` | `MazeGeneratorPlayground.stories.tsx` | **`Playground`** — интерактив: seed, size, level, minPathLength; кнопка «Сгенерировать»; MazeView + метрики (длина пути); **без** gameMachine |

REQ-UI-001: playground для отладки генератора в изоляции от игрового цикла.

## Assumptions

- `[ASSUMED]` Алгоритм: recursive backtracker на нечётной сетке (ADR-0003)
- `[ASSUMED]` Старт: ближайшая floor-клетка к `(1,1)`; финиш — к `(size-2, size-2)`
- `[ASSUMED]` `RETRY` regen с `deriveLevelSeed(sessionSeed, level) + 1` (тот же level, другой лабиринт)
- `[ASSUMED]` Fixture `coreLoopMaze` не удаляется
- `[ASSUMED]` `getMinPathLength(level) = 12 + level * 2` (ур.1 → 14 шагов минимум)

## Constitution compliance

- [x] Pure `generateMaze` + unit tests
- [x] Machine context, не React
- [x] Storybook для generated maze

## Verification

```bash
npm run test    # generateMaze.test.ts — 100 seeds
npm run storybook
```

## Handoff

Approved → **sdd-plan** → **sdd-tasks** → implement
