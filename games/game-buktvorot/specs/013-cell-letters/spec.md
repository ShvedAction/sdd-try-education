# Spec: Cell letters — буквы на клетках лабиринта

**ID:** 013-cell-letters  
**PRD ref:** US-013; FR-010…FR-013; Epic 1 (v2 core loop)  
**ADR ref:** [ADR-0008](../../docs/adr/0008-cell-letter-movement.md) (accepted)  
**Change:** [changes/004-cell-letters-pivot](../../changes/004-cell-letters-pivot/) (approved)  
**Зависит от:** `specs/006-procedural-maze`, `specs/009-typing-curriculum` (pool; очереди superseded), `specs/002-finish`  
**Supersedes:** механика очередей в `specs/001-core-loop` (legacy v1)  
**Дата:** 2026-06-11  
**Статус:** implemented (2026-06-09)

## Overview

Заменить управление через **четыре очереди букв** на **статическую разметку лабиринта**: при генерации уровня каждая floor-клетка получает одну букву (или пробел) из разблокированного curriculum-пула. Игрок видит буквы на **всем** поле, но за одно нажатие делает **один шаг** на **соседнюю** клетку с соответствующим символом. Разметка **не меняется** во время игры. Два pure-генератора — лабиринт (006) и `labelMazeCells` — с общим `levelSeed` и retry.

## User stories

### US-013: Движение по букве на соседней клетке

**Как** ученик 7–9 лет, **я хочу** видеть буквы на всём лабиринте и нажимать букву соседа, **чтобы** шаг за шагом дойти до финиша, практикуя слепую печать.

### US-013b: Пробел как символ

**Как** ученик, **я хочу** нажимать пробел, когда на соседней клетке отмечен пробел, **чтобы** учить длинную клавишу так же, как буквы.

## Requirements

### Functional — разметка и генерация

| ID | Given | When | Then |
|----|-------|------|------|
| REQ-013a | `maze`, `unlocked`, `labelSeed` | `labelMazeCells(maze, unlocked, labelSeed)` | `Map<CellKey, char>`: каждая floor-клетка → ровно один символ ∈ `unlocked`; стены без записей |
| REQ-013b | Тот же вход | Повторный вызов | Идентичная разметка (детерминизм) |
| REQ-013c | Любая floor-клетка `v` | Проверка INV-013 | ∀ пара соседей `a,b` of `v`: `label(a) ≠ label(b)` |
| REQ-013d | `levelSeed`, `level`, `sessionSeed` | `generateLevel(...)` | `{ maze, cellLabels }`; сначала `generateMaze`, затем `labelMazeCells` |
| REQ-013e | `labelMazeCells` не удовлетворяет INV-013 | `tryL = 0…K` | Retry с `hash(levelSeed, "label", tryL)` на **том же** maze |
| REQ-013f | Label retry исчерпан | `tryM++` | Новый maze с `hash(levelSeed, "maze", tryM)`; `tryL` сброс |
| REQ-013g | `levelSeed` | Любой шаг генерации | `mazeSeed = hash(levelSeed, "maze", tryM)`; `labelSeed = hash(levelSeed, "label", tryL)` |

### Functional — ввод и движение

| ID | Given | When | Then |
|----|-------|------|------|
| REQ-013h | `playing`, позиция `P`, сосед `N`, `label(N) === char` | `KEY_PRESSED` | `move` → позиция `N`; `cellLabels` без изменений |
| REQ-013i | `char` ∉ меток соседей `P` | `KEY_PRESSED` | `wrong` (−1 жизнь, блок 1 с) — как US-003 |
| REQ-013j | `char` ∈ `unlocked`, но не на соседях | `KEY_PRESSED` | `wrong` (не шаг на дальнюю клетку) |
| REQ-013k | INV-013 выполнен | `KEY_PRESSED` с валидным `char` | Ровно **один** сосед с этой буквой |
| REQ-013l | `Space` на клавиатуре | `mapKeyToChar` | `' '` (пробел как символ) |
| REQ-013m | Сосед с `label === ' '` | `KEY_PRESSED` Space | `move` на эту клетку |

### Functional — curriculum (amendment spec 009)

| ID | Given | When | Then |
|----|-------|------|------|
| REQ-013n | `level = 1` | `getUnlockedLetters(1)` | `{О, А, Л, В, ' '}` (5 символов) |
| REQ-013o | `level = N` (N ≥ 1) | `getUnlockedLetters(N)` | Префикс `CURRICULUM_ORDER` длины `min(5 + (N-1)*2, 34)` |
| REQ-013p | `CURRICULUM_ORDER` | Константа | `О А Л В` + пробел + `Ы Д … Ё` — **34** символа |
| REQ-013q | Любой `level ≥ 1` | `getUnlockedLetters` | Пробел ∈ пул (позиция 5 в порядке) |
| REQ-013r | `labelMazeCells` | Назначение | Только символы из `getUnlockedLetters(level)` |

**Таблица прогрессии (фрагмент):**

| Level | +символы | Накопленный пул (шт.) |
|-------|----------|------------------------|
| 1 | О А Л В ␠ | 5 |
| 2 | Ы Д | 7 |
| 3 | Ф Ж | 9 |
| … | +2/level | … |
| 15 | … | 33 |
| 16 | последний символ | **34** (полный) |

### Functional — UI

| ID | Given | When | Then |
|----|-------|------|------|
| REQ-013s | `MazeView`, `cellLabels` | Рендер | Буква на каждой floor-клетке; стены без текста |
| REQ-013t | `label === ' '` | Рендер клетки | `SpaceGlyph` — горизонтальная скруглённая плашка (mini-spacebar), нейтральный цвет; `aria-label="пробел"` |
| REQ-013u | `playing` | `KeyboardMap` | Подсвечены физические клавиши = буквы **соседей** игрока (не всего поля) |
| REQ-013v | Пробел среди соседей | `KeyboardMap` | Подсвечен **spacebar** тем же акцентом, что `SpaceGlyph` |
| REQ-013w | `level === 1`, первый сосед с пробелом | `BootcampOverlay` | Один шаг: «длинная клавиша внизу — пробел»; skippable |
| REQ-013x | `CurriculumBadge` | Header | Список unlocked; пробел отображается как «␠» или «пробел» `[ASSUMED]` |

### Non-functional

| ID | Given | When | Then |
|----|-------|------|------|
| NFR-013a | 100 seeds, level 1 | `generateLevel` | Успех; INV-013; pool size 5 |
| NFR-013b | levels 1…5 | unit tests | `labelMazeCells` + INV-013 |
| NFR-013c | Тот же `levelSeed` | Два вызова `generateLevel` | Идентичные `maze` + `cellLabels` |
| NFR-013d | Game logic libs | coverage | ≥ 80% `[ASSUMED]` constitution |

### Invariants

| ID | Инвариант |
|----|-----------|
| INV-013 | ∀ floor `v`: ∀ соседи `a,b` of `v` → `label(a) ≠ label(b)` |
| INV-014 | `cellLabels` immutable от `START`/`NEXT_LEVEL` до `RETRY`/`lost`/`won` на уровне |
| INV-015 | Ход только на 4-neighbor floor-клетку по совпадению буквы |

### Edge cases

| ID | Сценарий | Ожидаемое поведение |
|----|----------|---------------------|
| EDGE-013a | Тупик (1 сосед) | Одна подсвеченная клавиша; ход только туда |
| EDGE-013b | 4-way junction, level 1 | Разметка существует (пул 5 > degree 4) |
| EDGE-013c | `RETRY` / `lost` → retry | Новый `generateLevel` для того же `level` `[ASSUMED]` retrySalt в levelSeed |
| EDGE-013d | `char` вне unlocked | `wrong` до проверки соседей |
| EDGE-013e | Key repeat / пустой char | `ignore` |
| EDGE-013f | Финишная клетка с буквой | Шаг на финиш → `won` (spec 002) |
| EDGE-013g | Label + maze retry исчерпаны | `[ASSUMED]` throw / fallback с offset seed; log в dev |

### Pure functions

| Function | Ответственность |
|----------|-----------------|
| `hashLevelSeed(levelSeed, domain, try)` | Детерминированные производные seed |
| `labelMazeCells(maze, unlocked, labelSeed)` | Разметка всех floor-клеток; INV-013 |
| `assertLabelingInvariant(maze, cellLabels)` | Проверка INV-013 |
| `getFloorNeighbors(maze, position)` | До 4 соседних floor-клеток |
| `getNeighborLetters(position, cellLabels, maze)` | Символы соседей для UI / resolve |
| `generateLevel(level, sessionSeed, options?)` | maze + labels + joint retry |
| `resolveCellKeyPress(char, position, grid, cellLabels, unlocked?)` | `move` \| `wrong` \| `ignore` |
| `getUnlockedLetters(level)` | **Amended:** префикс 34 символов, старт 5 |
| `CURRICULUM_ORDER` | **Amended:** пробел после ОАЛВ |

### Machine / context

| Field | Change |
|-------|--------|
| `cellLabels` | `ReadonlyMap<string, string>` — ключ `"x,y"`; immutable на уровень |
| `queues` | **Удалить** из runtime context |
| `bumpDirection` | **Удалить** / не используется в v2 |
| `createLevelContext` | `generateLevel` вместо `buildInitialQueues` |
| `applyKeyPressOutcome` | `resolveCellKeyPress`; без `shiftQueueWithRefill` |

События machine без изменений: `KEY_PRESSED`, `RETRY`, `NEXT_LEVEL`.

## REMOVED (was spec 001 / 009 runtime)

- Четыре `DirectionQueues`, `shiftQueueWithRefill`, `pickCurriculumLetter`
- `DirectionHints`, `ControlMap` в `GameScreen`
- `CurriculumQueuesPanel` в игровом UI
- Bump в стену по направлению (REQ-001 bump path)
- `buildInitialQueues` в runtime (тесты fixture могут остаться до удаления)

`ControlMap` — **deprecated story only** (не в production layout).

## Out of scope

- Ввод **цепочки** букв всего маршрута за раз
- Динамический пересчёт букв после хода
- Слова / фразы на клетку
- QWERTY
- Камера / рост размера лабиринта (spec 010)
- Статистика сессии (spec 008)
- `maxDegree` gate на L1 (отклонено: пул 5)

## Storybook stories (required)

| Component | Story file | States |
|-----------|------------|--------|
| `MazeView` | `MazeView.stories.tsx` | `CellLettersLevel1`, `CellLettersWithSpace`, `CellLettersLevel5` |
| `SpaceGlyph` | `SpaceGlyph.stories.tsx` | `Default`, `Highlighted` |
| `KeyboardMap` | `KeyboardMap.stories.tsx` | `NeighborLetters`, `NeighborWithSpace`, `WrongKeyFlash`, `InputBlocked` |
| `GameScreen` | `GameScreen.stories.tsx` | `CellLettersPlaying`, `CellLettersLevel1`, `LevelComplete` (existing) |
| `BootcampOverlay` | `BootcampOverlay.stories.tsx` | `SpaceStep` (новый шаг) |
| `CurriculumBadge` | `CurriculumBadge.stories.tsx` | `Letters_OALV_Space` |
| `LabelingPlayground` | `LabelingPlayground.stories.tsx` | **`Playground`** — seed, level, maze + labels; метрики INV-013; **без** machine `[ASSUMED]` |
| `ControlMap` | `ControlMap.stories.tsx` | `Deprecated` (пометка legacy) |

REQ-UI-013: `LabelingPlayground` — отладка `labelMazeCells` / `generateLevel` в изоляции (аналог `MazeGeneratorPlayground`).

## Assumptions

- `[ASSUMED]` `MAX_LABEL_RETRIES = 20`; `MAX_MAZE_RETRIES` = 5 (как 006) или 10 при joint gen
- `[ASSUMED]` `hashLevelSeed` — 32-bit integer mix (djb2 / mulberry32 seed fold)
- `[ASSUMED]` `labelMazeCells` — backtracking или greedy + shuffle с проверкой INV-013
- `[ASSUMED]` `RETRY` использует `deriveLevelSeed(sessionSeed, level) + retrySalt` как в 006
- `[ASSUMED]` Fixture `coreLoopLabels` для unit-тестов (замена `coreLoopQueues` в cell-mode tests)
- `[ASSUMED]` Сообщения feedback: «`А` → вперёд» заменить на «`А` → шаг» `[TBD]` ux-principles
- `[ASSUMED]` Level 16: последний +1 символ до полных 34 (как Ё в spec 009)

## Constitution compliance

- [x] Game logic в pure functions + XState; React — рендер
- [x] Keyboard-first; Space = символ
- [x] Storybook states для maze, keyboard, space, bootcamp
- [x] Ободряющий тон; wrong без «проиграл»
- [x] No PII

## Verification

```bash
npm run test
npm run storybook
```

## Handoff

Plan: [plan.md](./plan.md) · Data model: [data-model.md](./data-model.md) · Tasks: [tasks.md](./tasks.md)

**sdd-tasks** done → implement по [tasks.md](./tasks.md) → archive change 004
