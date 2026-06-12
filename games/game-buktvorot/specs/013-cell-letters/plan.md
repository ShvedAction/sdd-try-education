# Plan: Cell letters — US-013

**Spec:** [spec.md](./spec.md)  
**ADR:** [0008-cell-letter-movement.md](../../docs/adr/0008-cell-letter-movement.md) (accepted)  
**Change:** [004-cell-letters-pivot](../../changes/004-cell-letters-pivot/) (approved)  
**Дата:** 2026-06-11  
**Статус:** approved

## Constitution check

- [x] Логика в `src/lib/cells/`, `src/lib/level/`, `resolveCellKeyPress`; machine — transitions only
- [x] Storybook: `MazeView`, `SpaceGlyph`, `KeyboardMap`, `LabelingPlayground`, `GameScreen`, `BootcampOverlay`
- [x] Standalone; без новых npm-зависимостей
- [x] Keyboard-first; Space = символ
- [x] Child UX: ободряющие сообщения; `SpaceGlyph` + bootcamp

## Technical approach

### 1. Curriculum amendment (REQ-013n…p)

Вставить `' '` в `CURRICULUM_ORDER` **после** `В` (индекс 4):

```typescript
export const SPACE_CHAR = ' ' as const;

export const CURRICULUM_ORDER = [
  'О', 'А', 'Л', 'В', SPACE_CHAR,
  'Ы', 'Д', /* … */ 'Ё',
] as const; // length 34

export function getUnlockedLetterCount(level: number): number {
  if (level < 1) return 5;
  return Math.min(5 + (level - 1) * 2, CURRICULUM_ORDER.length);
}
```

Обновить тесты `getUnlockedLetters.test.ts`: L1 = 5, L16 = 34.

### 2. Cell labeling lib (`src/lib/cells/`)

**`hashLevelSeed(levelSeed, domain, tryIndex)`** — 32-bit FNV/djb mix для `maze` / `label` веток.

**`getFloorCells(grid)`** — список `{x,y}` всех floor-клеток.

**`getFloorNeighbors(grid, position)`** — до 4 ортогональных floor-соседей (reuse `collision` deltas).

**`assertLabelingInvariant(grid, cellLabels)`** — проверка INV-013 для каждой floor-клетки.

**`labelMazeCells(grid, unlocked, labelSeed)`:**

1. `cells = getFloorCells(grid)`; shuffle порядок через `createSeededRandom(labelSeed)`
2. Для каждой клетки `c`: выбрать `char` из `unlocked`, такой что `char ≠ label(n)` для всех **уже размеченных** соседей `n` of `c`
3. Если нет кандидата → throw `LabelingFailed`
4. `assertLabelingInvariant` → return `ReadonlyMap`

`[ASSUMED]` при `|unlocked| ≥ 5` и degree ≤ 4 greedy почти всегда успешен; иначе throw → retry.

**`toCellKey` / `fromCellKey`** — утилиты в `cellKey.ts`.

### 3. Level generation (`src/lib/level/generateLevel.ts`)

```typescript
export interface GeneratedLevel extends GeneratedMaze {
  cellLabels: ReadonlyMap<string, string>;
}

export function generateLevel(
  level: number,
  sessionSeed: number,
  retrySalt = 0,
): GeneratedLevel
```

Алгоритм (REQ-013d…g):

```
levelSeed = deriveLevelSeed(sessionSeed, level) + retrySalt
unlocked = getUnlockedLetters(level)
for tryM in 0..MAX_MAZE_RETRIES-1:
  maze = generateMaze(hashLevelSeed(levelSeed, 'maze', tryM), { minPathLength })
  for tryL in 0..MAX_LABEL_RETRIES-1:
    try cellLabels = labelMazeCells(maze.grid, unlocked, hashLevelSeed(levelSeed, 'label', tryL))
    return { ...maze, cellLabels }
throw LabelGenerationError
```

Константы: `MAX_LABEL_RETRIES = 20`, `MAX_MAZE_RETRIES = 5` (как 006).

**`createLevelContext`** — заменить прямой `generateMaze` + `buildInitialQueues` на `generateLevel`.

### 4. Input resolution

**`resolveCellKeyPress(char, position, grid, cellLabels, allowedLetters?)`:**

1. `!char` → `ignore`
2. `allowedLetters` && `!allowedLetters.has(char)` → `wrong`
3. `neighbors = getFloorNeighbors(grid, position)`
4. `matches = neighbors.filter(n => cellLabels.get(toCellKey(n)) === char)`
5. `matches.length === 1` → `move` + `target`
6. иначе → `wrong` (0 или >1 — последнее не должно случаться при INV-013)

**`applyKeyPressOutcome`** — переписать на `resolveCellKeyPress`; убрать `applyCurriculumShiftWithRefill`, bump branch.

**`formatKeyFeedback`** — убрать direction suffix для move; `[TBD]` «`А` → шаг» вместо «вправо».

### 5. Keyboard: Space

**`ycukenLayout.ts`:**

```typescript
{ code: 'Space', label: '␠', row: 4, colSpan: 6 } // или отдельный spacebar row
```

**`mapKeyToChar('Space')` → `' '`** (сейчас `null`).

### 6. UI

| Компонент | Изменение |
|-----------|-----------|
| `SpaceGlyph` | Новый: pill SVG/div, props `highlighted?` |
| `CellLetter` | `[ASSUMED]` inline в MazeView: буква или `<SpaceGlyph />` |
| `MazeView` | Prop `cellLabels`; рендер символа в floor-клетке; убрать `hints`, bump classes |
| `KeyboardMap` | `highlightChars: string[]` + `highlightSpace`; убрать привязку к `queues` / direction heads |
| `GameScreenView` | Убрать `ControlMap`, `DirectionHints`, `CurriculumQueuesPanel`; передать `cellLabels` |
| `GameContext` | `cellLabels`, `neighborLetters` (derived); убрать `queues`, `hints`, `bumpDirection` |
| `CurriculumBadge` | Отображать пробел как «пробел» / `␠` |
| `BootcampOverlay` | Шаг `SpaceStep` при L1 |
| `LabelingPlayground` | Как `MazeGeneratorPlayground`: level, seed, кнопка generate, INV-013 status |

`ControlMap` — оставить файл + story `Deprecated`; не импортировать в `GameScreenView`.

### 7. Machine (`gameMachine.ts`)

**Context:** удалить `queues`, `refillCursors`, `bumpDirection`; добавить `cellLabels`.

**States:** без новых. Убрать bump-related assign в `KEY_PRESSED` playing handler.

**`createInitialContext` / idle:** `cellLabels` из `generateLevel(1, …)` или пустая map до START — `[ASSUMED]` generate on START only (как сейчас maze).

### 8. Fixtures & tests

**`coreLoopLabels.ts`** — маленький 7×7 grid (можно тот же topology что `coreLoopMaze`) + валидная разметка INV-013 для machine tests.

**`gameMachine.test.ts`** — `withFixtureLevel()` с `coreLoopMaze` + `coreLoopLabels`; сценарии move / wrong / win без очередей.

Queue/curriculum queue tests (`buildInitialQueues`, `queueLetterCoverage`) — **оставить** (регрессия lib), но не в runtime path.

## File changes

### New files

| Path | Purpose |
|------|---------|
| `src/lib/cells/cellKey.ts` | `toCellKey`, `fromCellKey` |
| `src/lib/cells/getFloorCells.ts` | Список floor-позиций |
| `src/lib/cells/getFloorNeighbors.ts` | 4-neighborhood floor |
| `src/lib/cells/assertLabelingInvariant.ts` | INV-013 |
| `src/lib/cells/assertLabelingInvariant.test.ts` | |
| `src/lib/cells/labelMazeCells.ts` | Разметка + throw |
| `src/lib/cells/labelMazeCells.test.ts` | Детерминизм, INV, L1 pool |
| `src/lib/cells/hashLevelSeed.ts` | Seed mix |
| `src/lib/cells/hashLevelSeed.test.ts` | |
| `src/lib/cells/getNeighborLetters.ts` | Для UI / resolve |
| `src/lib/cells/getNeighborLetters.test.ts` | |
| `src/lib/level/generateLevel.ts` | Joint maze + label |
| `src/lib/level/generateLevel.test.ts` | NFR-013a/c, retry |
| `src/lib/game/resolveCellKeyPress.ts` | move / wrong / ignore |
| `src/lib/game/resolveCellKeyPress.test.ts` | |
| `src/lib/maze/fixtures/coreLoopLabels.ts` | Fixture разметки |
| `src/components/SpaceGlyph/SpaceGlyph.tsx` | Mini-spacebar |
| `src/components/SpaceGlyph/SpaceGlyph.module.css` | |
| `src/components/SpaceGlyph/SpaceGlyph.stories.tsx` | Default, Highlighted |
| `src/components/LabelingPlayground/LabelingPlayground.tsx` | Dev UI |
| `src/components/LabelingPlayground/LabelingPlayground.stories.tsx` | Playground |

### Modified files

| Path | Change |
|------|--------|
| `src/lib/curriculum/curriculumOrder.ts` | Пробел после ОАЛВ; 34 символа |
| `src/lib/curriculum/getUnlockedLetters.ts` | `5 + (level-1)*2`, cap 34 |
| `src/lib/curriculum/getUnlockedLetters.test.ts` | L1=5, counts |
| `src/lib/keyboard/ycukenLayout.ts` | Space key; `mapKeyToChar` → `' '` |
| `src/lib/keyboard/mapKeyToChar.test.ts` | Space test |
| `src/lib/game/createLevelContext.ts` | `generateLevel` |
| `src/lib/game/applyKeyPressOutcome.ts` | `resolveCellKeyPress` |
| `src/lib/game/applyKeyPressOutcome.test.ts` | Переписать |
| `src/lib/game/formatKeyFeedback.ts` | Move без direction |
| `src/machines/gameMachine.ts` | Context v2 |
| `src/machines/gameMachine.test.ts` | Fixture labels |
| `src/types.ts` | `GameContextValue` v2 |
| `src/context/GameContext.tsx` | Derived neighbors |
| `src/components/MazeView/MazeView.tsx` | `cellLabels`, letters |
| `src/components/MazeView/MazeView.module.css` | Letter overlay |
| `src/components/MazeView/MazeView.stories.tsx` | CellLetters* |
| `src/components/KeyboardMap/KeyboardMap.tsx` | Neighbor highlight |
| `src/components/KeyboardMap/KeyboardMap.stories.tsx` | NeighborLetters, NeighborWithSpace |
| `src/components/GameScreen/GameScreenView.tsx` | Убрать ControlMap, cellLabels |
| `src/components/GameScreen/GameScreen.stories.tsx` | CellLettersPlaying |
| `src/components/CurriculumBadge/CurriculumBadge.tsx` | Пробел в списке |
| `src/components/CurriculumBadge/CurriculumBadge.stories.tsx` | Letters_OALV_Space |
| `src/components/BootcampOverlay/BootcampOverlay.tsx` | Space step |
| `src/components/BootcampOverlay/BootcampOverlay.stories.tsx` | SpaceStep |
| `src/components/ControlMap/ControlMap.stories.tsx` | Tag `Deprecated` |
| `docs/sdd/architecture.md` | Modules v2 |
| `docs/sdd/constitution.md` | Feedback без очередей/bump |
| `docs/sdd/ux-principles.md` | Cell letters, SpaceGlyph |

### Deprecated (no runtime import)

| Path | Note |
|------|------|
| `src/lib/game/resolveKeyPress.ts` | Удалить после migrate tests или оставить @deprecated |
| `src/lib/curriculum/buildInitialQueues.ts` | Не в createLevelContext |
| `src/components/DirectionHints/` | Не в GameScreen |
| `src/components/CurriculumQueuesPanel/` | Storybook only |

## State machine

Без новых states/events. Упрощение `KEY_PRESSED`:

```
playing + KEY_PRESSED(char)
  → resolveCellKeyPress
  → move: position = target; check finish → won | playing
  → wrong: lives--; inputBlocked 1s
  → ignore: no-op
```

`bump` path **удалён**.

```
START / NEXT_LEVEL / RETRY
  → createLevelContext → generateLevel → fresh grid + cellLabels
```

## Storybook mapping

| Spec story | File | Args / setup |
|------------|------|----------------|
| `CellLettersLevel1` | `MazeView.stories.tsx` | `generateLevel(1, 42).cellLabels` |
| `CellLettersWithSpace` | idem | fixture с соседом `' '` |
| `CellLettersLevel5` | idem | level 5 seed |
| `Default`, `Highlighted` | `SpaceGlyph.stories.tsx` | — |
| `NeighborLetters` | `KeyboardMap.stories.tsx` | `highlightChars: ['О','А']` |
| `NeighborWithSpace` | idem | `highlightSpace: true` |
| `CellLettersPlaying` | `GameScreen.stories.tsx` | mock Provider + labels |
| `SpaceStep` | `BootcampOverlay.stories.tsx` | step id |
| `Letters_OALV_Space` | `CurriculumBadge.stories.tsx` | `getUnlockedLetters(1)` |
| `Playground` | `LabelingPlayground.stories.tsx` | interactive |
| `Deprecated` | `ControlMap.stories.tsx` | parameters.deprecated |

## ADR triggers

| Решение | ADR |
|---------|-----|
| Cell letters, static label, INV-013, seed | **0008** (accepted) — достаточно |
| Curriculum + space | Дополнение в **0007** + **0008** — новый ADR не нужен |
| Новые npm-пакеты | Нет |

## Validation commands

```bash
npm run typecheck
npm run lint
npm run test
npm run build
npm run storybook
```

## Risks

| Risk | Mitigation |
|------|------------|
| `labelMazeCells` fail после всех retry | `generateLevel` throw; тест 100 seeds L1; увеличить MAX_LABEL_RETRIES |
| Machine tests завязаны на очереди | `coreLoopLabels` + переписать scenarios |
| KeyboardMap regression | Stories NeighborLetters + e2e manual |
| Мелкие клетки + буквы | CSS `font-size` clamp; spec 010 camera позже |
| `resolveKeyPress` orphaned | Удалить или re-export deprecated после migrate |
| Curriculum 34 vs старые тесты «33 буквы» | Обновить count assertions |

## Implementation order (для sdd-tasks)

1. **Curriculum** — `SPACE_CHAR`, order, `getUnlockedLetters`, tests
2. **Cells lib** — `cellKey`, neighbors, `hashLevelSeed`, `assertLabelingInvariant`, `labelMazeCells`, tests
3. **`generateLevel`** + tests
4. **`resolveCellKeyPress`** + `mapKeyToChar(Space)` + tests
5. **`createLevelContext`**, `applyKeyPressOutcome`, **machine** context migration
6. **`coreLoopLabels`** + `gameMachine.test.ts`
7. **UI** — `SpaceGlyph`, `MazeView` cell letters
8. **UI** — `KeyboardMap`, `GameScreenView`, `GameContext`, `CurriculumBadge`
9. **Bootcamp** space step, **LabelingPlayground**, stories
10. **Docs** — architecture, constitution, ux-principles; deprecate ControlMap in layout
11. Verify full suite + archive change 004 delta

## Handoff

Approved plan → **sdd-tasks** → implement
