# Data model: Procedural maze

**Plan:** [plan.md](./plan.md)  
**Дата:** 2026-06-09

## Entities

### GeneratedMaze

| Field | Type | Description |
|-------|------|-------------|
| `grid` | `MazeGrid` | wall \| floor |
| `start` | `Position` | Старт уровня |
| `finish` | `Position` | Финиш (звезда) |

### MazeGenerationOptions

Параметры `generateMaze(seed, options)`:

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `size` | `number` | `15` | Сторона сетки |
| `minPathLength` | `number` | `getMinPathLength(level)` | Мин. длина кратчайшего пути start→finish (в шагах по полу) |

### Min path length

```typescript
getMinPathLength(level: number): number  // 12 + level * 2
```

| Level | `minPathLength` |
|-------|-----------------|
| 1 | 14 |
| 2 | 16 |
| 3 | 18 |
| … | растёт с уровнем |

`[ASSUMED]` База 12 + 2 за уровень: на старте не «3 шага до звезды», на поздних уровнях длиннее.

### SessionSeed

| Field | Type | Constraints |
|-------|------|-------------|
| `sessionSeed` | `number` | Из `GameProps.seed ?? 42` |

### LevelSeed (derived)

```
levelSeed = deriveLevelSeed(sessionSeed, level) + retrySalt
```

| Field | Type | Description |
|-------|------|-------------|
| `retrySalt` | `number` | 0 по умолчанию; +1 на каждый `RETRY` |

## GameMachineContext (additions)

| Field | Type | Description |
|-------|------|-------------|
| `sessionSeed` | `number` | Константа сессии |
| `retrySalt` | `number` | Смещение для regen |

`grid`, `position`, `finishPosition` — теперь из `generateMaze`, не константы fixture.

## GameContextValue (additions)

| Field | Type |
|-------|------|
| `grid` | `MazeGrid` |

## Events (unchanged + behavior)

| Event | Maze effect |
|-------|-------------|
| `START` | `level=1`, `retrySalt=0`, generate |
| `NEXT_LEVEL` | `level++`, `retrySalt=0`, generate |
| `RETRY` | `level=1`, `retrySalt++`, generate |

## GameProps

| Field | Use |
|-------|-----|
| `seed?: number` | → `sessionSeed` |

## Validation rules

1. ∀ успешный `generateMaze` → `hasPath(grid, start, finish) === true`
2. ∀ успешный `generateMaze` → `shortestPathLength(grid, start, finish) >= options.minPathLength`
3. `start !== finish` (координаты)
4. `position` всегда на `grid[start.y][start.x] === 'floor'`
5. `finishPosition` на floor
6. Детерминизм: `(sessionSeed, level, retrySalt)` → тот же grid

Если (1) или (2) не выполнено — retry генерации с `seed + attempt` (до `MAX_GENERATION_RETRIES`).

## Storage

Без изменений — FR-006 out of scope.

## Relationships

- `sessionSeed` + `level` + `retrySalt` → `generateMaze` → `GameMachineContext.grid`
- `MazeView` ← `context.grid`
