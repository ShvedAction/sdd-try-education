# Data model: Core loop

**Plan:** [plan.md](./plan.md)  
**Дата:** 2026-06-09

## Entities

### GameMachineContext

Контекст XState — единственный источник игрового состояния во время сессии.

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| `status` | `GameStatus` | `idle \| playing \| inputBlocked \| won \| lost` | Зеркало machine state для UI/stories |
| `lives` | `number` | 0…3 | Ошибки ввода |
| `position` | `Position` | в границах grid, на `floor` | Клетка персонажа |
| `queues` | `DirectionQueues` | 4× длина 3 | Очереди букв по направлениям |
| `refillCursors` | `RefillCursors` | 4× index ≥ 0 | Индекс в `REFILL_SEQUENCES[direction]` |
| `grid` | `MazeGrid` | фиксирован fixture | Лабиринт spec 001 |
| `bumpDirection` | `Direction \| null` | null вне bump | Визуальная отдача REQ-004 |
| `message` | `string` | русский, ободряющий | Статус для ученика |

### Position

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| `x` | `number` | 0…width-1 | Колонка |
| `y` | `number` | 0…height-1 | Строка |

### DirectionQueues

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| `up` | `string[]` | len=3, кириллица | Очередь вверх |
| `down` | `string[]` | len=3 | Очередь вниз |
| `left` | `string[]` | len=3 | Очередь влево |
| `right` | `string[]` | len=3 | Очередь вправо |

**Инвариант INV-001:** `head(up)`, `head(down)`, `head(left)`, `head(right)` — попарно различны.

**Инвариант INV-002 (межочередность):** ∀ буква `b` в `queues[d]` — `b` не встречается в `queues[d']` для `d' ≠ d`.

### RefillCursors

| Field | Type | Description |
|-------|------|-------------|
| `up` | `number` | Следующий индекс в `REFILL_SEQUENCES.up` |
| `down` | `number` | … |
| `left` | `number` | … |
| `right` | `number` | … |

### MazeGrid (fixture)

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| cells | `Cell[][]` | `Cell = 'wall' \| 'floor'` | 7×7 для spec 001 |

Метаданные fixture (не в runtime context, константы в файле):

| Constant | Value | Description |
|----------|-------|-------------|
| `CORE_LOOP_START` | `{ x: 1, y: 1 }` | Старт уровня |
| `CORE_LOOP_FINISH` | `{ x: 5, y: 5 }` | Финиш (рендер ★; `won` — spec 002) |

### ResolveKeyPressResult

Результат pure function, не хранится в context.

| Field | Type | Description |
|-------|------|-------------|
| `type` | `'move' \| 'bump' \| 'wrong' \| 'ignore'` | Исход нажатия |
| `direction` | `Direction?` | Только при `move` / `bump` |

### CoreLoopFixture (module constants)

| Constant | Type | Description |
|----------|------|-------------|
| `INITIAL_QUEUES` | `DirectionQueues` | REQ-009, удовлетворяет INV-001/002 |
| `REFILL_SEQUENCES` | `Record<Direction, string[]>` | Предзаданные буквы для refill |
| `LETTER_POOL` | `string[]` | Fallback при исчерпании sequence |

Пример начальных очередей (из scaffold, проверены на INV-001/002):

```
up:    Ф, В, Ф
down:  Д, Ж, Д
left:  Ы, П, Р
right: А, О, Л
```

Головы: `Ф`, `Д`, `Ы`, `А` — уникальны; межочередных пересечений нет.

## Relationships

- `GameMachineContext` 1→1 `MazeGrid` (fixture, immutable)
- `GameMachineContext` 1→1 `DirectionQueues`
- `GameMachineContext` 1→1 `RefillCursors` (синхрон с очередями при каждом move)
- `Position` ∈ `MazeGrid` (логически)

## Storage (MVP)

| Entity | Storage | Key pattern |
|--------|---------|-------------|
| Game session | in-memory (machine context) | — |
| Progress | — | out of scope (FR-006, spec 002+) |
| Settings | — | out of scope |

## Derived fields

| Field | Formula / logic |
|-------|-----------------|
| `hints` (UI) | `getQueueHeads(queues)` → `{ up: [head], … }` или напрямую `queues[d][0]` |
| `inputBlocked` (UI) | `state.matches('inputBlocked')` |
| Следующая позиция | `nextPosition(position, direction)` |
| Допустимость хода | `canMove(grid, position, direction)` |

## Validation rules

1. **INV-001:** уникальные головы — `assertUniqueHeads(queues)` в тестах и при инициализации.
2. **INV-002:** при `canAppendLetter(queues, direction, letter)` — `letter` ∉ других очередей.
3. **REQ-011:** после `shiftQueueWithRefill` длина каждой очереди = 3.
4. **REQ-005:** `wrong` только если `char` не совпадает ни с одной из 4 голов.
5. **REQ-004:** при `bump` — `position` и `queues` неизменны.
6. **START / RETRY:** `lives = 3`, `position = CORE_LOOP_START`, `queues = INITIAL_QUEUES`, `refillCursors = {0,0,0,0}`.

## Events (machine input)

```typescript
type GameMachineEvent =
  | { type: 'START' }
  | { type: 'KEY_PRESSED'; char: string }
  | { type: 'RETRY' }
  | { type: 'INPUT_UNBLOCKED' }  // internal
  | { type: 'BUMP_END' };        // internal
```
