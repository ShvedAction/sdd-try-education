# Data model: Typing curriculum

**Plan:** [plan.md](./plan.md)  
**Дата:** 2026-06-11

## Entities

### CurriculumOrder

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| `CURRICULUM_ORDER` | `readonly string[]` | length 33, unique | Фиксированный порядок разблокировки |

### UnlockedLetters (derived)

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| `letters` | `string[]` | Префикс `CURRICULUM_ORDER` | Разблокировано на уровне |
| `count` | `number` | `min(4 + (level-1)*2, 33)` | Размер пула |

### DirectionQueues (existing, source changes)

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| `up/down/left/right` | `string[]` | length 3 each | Все символы ∈ unlocked(level) |
| heads | 4 chars | Попарно уникальны (INV-001) | `queue[d][0]` |

### GameMachineContext (extended usage)

| Field | Type | Change |
|-------|------|--------|
| `level` | `number` | Определяет unlocked pool + maze |
| `queues` | `DirectionQueues` | Из `buildInitialQueues(level, seed)` |
| `refillCursors` | `RefillCursors` | Сброс 0; sequences не используются в runtime |

### CurriculumBadge (UI)

| Field | Type | Description |
|-------|------|-------------|
| `letters` | `string[]` | `getUnlockedLetters(level)` для отображения |
| `level` | `number` | Опционально подпись «Уровень N» |

## Relationships

- `level` 1→1 `UnlockedLetters` (derived)
- `UnlockedLetters` 1→N символов в `DirectionQueues` (все буквы очередей ⊆ unlocked)
- `deriveLevelSeed(sessionSeed, level) + retrySalt` → seed для `buildInitialQueues`

## Storage (MVP)

| Entity | Storage | Key |
|--------|---------|-----|
| Curriculum progress | in-memory | `context.level` (нет отдельного ключа) |
| `CURRICULUM_ORDER` | code constant | — |

## Derived fields

```typescript
unlockedCount(level) = min(4 + (level - 1) * 2, 33)
getUnlockedLetters(level) = CURRICULUM_ORDER.slice(0, unlockedCount(level))
queueSeed = deriveLevelSeed(sessionSeed, level) + retrySalt
```

## Validation rules

- `assertUniqueHeads(queues)` после каждого `buildInitialQueues`
- ∀ letter ∈ any queue → letter ∈ `getUnlockedLetters(level)`
- `level >= 1`
- Refill: `pickNextLetter` только из `getRefillPool(level)`; пустые sequences
- Нажатая буква ∉ unlocked → `resolveKeyPress` → `wrong`
