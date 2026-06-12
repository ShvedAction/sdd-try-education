# Data model: Cell letters

**Plan:** [plan.md](./plan.md)  
**Spec:** [spec.md](./spec.md)  
**Дата:** 2026-06-11

## Entities

### CellKey

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| key | `string` | `"${x},${y}"` | Идентификатор клетки на сетке |

```typescript
export function toCellKey(position: Position): string;
export function fromCellKey(key: string): Position;
```

### CellLabels

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| `labels` | `ReadonlyMap<CellKey, string>` | 1 entry per floor cell | Статическая разметка уровня |
| char | `string` | length 1; `' '` allowed | Символ на клетке |

**Правила:**

- Ключ есть ⟺ `grid[y][x] === 'floor'`
- `label ∈ getUnlockedLetters(level)`
- INV-013: ∀ floor `v`, ∀ соседи `a,b` of `v` → `label(a) ≠ label(b)`

### GeneratedLevel (extends GeneratedMaze)

| Field | Type | Description |
|-------|------|-------------|
| `grid` | `MazeGrid` | Из spec 006 |
| `start` | `Position` | |
| `finish` | `Position` | |
| `shortestPath` | `number` | |
| `cellLabels` | `ReadonlyMap<CellKey, string>` | **NEW** |

### CurriculumOrder (amended)

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| `CURRICULUM_ORDER` | `readonly string[]` | length **34**, unique | `О А Л В` + `' '` + `Ы Д … Ё` |
| `SPACE_CHAR` | `' '` | const | Пробел как символ |

### UnlockedLetters (amended)

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| `letters` | `string[]` | Префикс `CURRICULUM_ORDER` | |
| `count` | `number` | `min(5 + (level-1)*2, 34)` | Level 1 → 5 |

### NeighborLetters (derived, runtime UI)

| Field | Type | Description |
|-------|------|-------------|
| `chars` | `Set<string>` | Уникальные символы на floor-соседях игрока |
| `cells` | `Array<{ position: Position; char: string }>` | Для подсветки / debug |

```typescript
getNeighborLetters(position, grid, cellLabels) → NeighborLetters
```

### GameMachineContext (v2)

| Field | Type | Change |
|-------|------|--------|
| `cellLabels` | `ReadonlyMap<CellKey, string>` | **ADD** — immutable на уровень |
| `queues` | — | **REMOVE** |
| `refillCursors` | — | **REMOVE** |
| `bumpDirection` | — | **REMOVE** |
| `grid`, `position`, `finishPosition` | existing | Без изменений |
| `level`, `sessionSeed`, `retrySalt` | existing | `generateLevel` в `createLevelContext` |
| `lives`, `status`, `message`, `lastPressedChar` | existing | |

### ResolveCellKeyPressResult

| Field | Type | Values |
|-------|------|--------|
| `type` | union | `'move' \| 'wrong' \| 'ignore'` |
| `target` | `Position?` | Целевая клетка при `move` |

**Нет** `bump` в v2.

### KeyboardMapProps (amended)

| Field | Type | Change |
|-------|------|--------|
| `highlightChars` | `string[]` | Буквы **соседей** (было: головы очередей) |
| `unlockedLetters` | `string[]` | Опционально: приглушить вне пула |
| `highlightSpace` | `boolean` | `true` если `' '` ∈ соседей |

### MazeViewProps (amended)

| Field | Type | Change |
|-------|------|--------|
| `cellLabels` | `ReadonlyMap<CellKey, string>` | **ADD** |
| `hints` | — | **REMOVE** |
| `bumpDirection` | — | **REMOVE** |

## Relationships

```
sessionSeed + level + retrySalt
    → levelSeed
    → hash(levelSeed, "maze", tryM) → generateMaze → grid
    → hash(levelSeed, "label", tryL) → labelMazeCells → cellLabels

position + cellLabels + grid
    → getNeighborLetters → KeyboardMap.highlightChars

KEY_PRESSED(char)
    → resolveCellKeyPress → target position | wrong
```

## Seed derivation

```typescript
levelSeed = deriveLevelSeed(sessionSeed, level) + retrySalt
mazeSeed = hashLevelSeed(levelSeed, 'maze', tryM)
labelSeed = hashLevelSeed(levelSeed, 'label', tryL)
```

`hashLevelSeed` — детерминированный 32-bit mix (string domain + try index).

## Storage (MVP)

| Entity | Storage | Key |
|--------|---------|-----|
| `cellLabels` | in-memory | `GameMachineContext` |
| `CURRICULUM_ORDER` | code constant | — |

## Validation rules

- `assertLabelingInvariant(grid, cellLabels)` после каждого `labelMazeCells`
- `cellLabels.size === countFloorCells(grid)`
- `resolveCellKeyPress`: при INV-013 ≤1 сосед с данным `char`
- `mapKeyToChar('Space') === ' '`
- `char ∉ unlocked` → `wrong` (до поиска соседа)

## Legacy (не в runtime после 013)

| Entity | Fate |
|--------|------|
| `DirectionQueues` | Тип остаётся для старых тестов / stories до cleanup |
| `buildInitialQueues` | Не вызывается из `createLevelContext` |
| `coreLoopQueues` fixture | Оставить для unit-тестов queue lib; machine tests → `coreLoopLabels` |
