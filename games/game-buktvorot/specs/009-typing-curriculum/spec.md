# Spec: Typing curriculum — учебная прогрессия букв

**ID:** 009-typing-curriculum  
**PRD ref:** Backlog US-009; Open question «набор букв в очередях»  
**Источник:** `docs/brain-dumps/003-playtest-few-levels.md` (п.4)  
**Зависит от:** `specs/001-core-loop`, `specs/006-procedural-maze` (approved)  
**Дата:** 2026-06-11  
**Статус:** approved — **частично superseded:** пул букв (`CURRICULUM_ORDER`, `getUnlockedLetters`) живёт; требования к **очередям** уходят в spec 013 ([change 004](../../changes/004-cell-letters-pivot/), [ADR-0008](../../docs/adr/0008-cell-letter-movement.md))

## Overview

Заменить фиксированный набор `INITIAL_QUEUES` / `LETTER_POOL` на **учебную программу слепой печати**: сначала буквы **по пальцам** (домашний ряд целиком), затем верхний и нижний ряды парами; на каждом уровне +2 новые буквы. Очереди, refill и контекст уровня — только из разблокированного пула + **CrossQueueLetterRule** (INV-001).

Идея «целое слово на клетку» — **вне scope** (отдельный spec).

## User stories

### US-009: Учебный набор букв по уровню

**Как** ученик 7–9 лет, **я хочу** печатать сначала буквы одной зоны клавиатуры, **чтобы** освоить слепую печать постепенно.

**Как** система, **я хочу** ограничивать буквы в очередях уровнем, **чтобы** сложность ввода росла вместе с лабиринтом.

## Requirements

### Functional

| ID | Given | When | Then |
|----|-------|------|------|
| REQ-001 | `level = 1` | `getUnlockedLetters(1)` | Ровно `{О, А, Л, В}` |
| REQ-001b | `level = N` (N ≥ 1) | `getUnlockedLetters(N)` | Первые `min(4 + (N - 1) * 2, 33)` букв из `CURRICULUM_ORDER` |
| REQ-002 | Уровень N | `START` / `NEXT_LEVEL` / `RETRY` | Начальные очереди из разблокированных букв; **INV-001** |
| REQ-003 | Сдвиг очереди | `shiftQueueWithRefill` | Refill только из `getUnlockedLetters(level)` |
| REQ-004 | Разблокировано < 4 букв | — | Невозможно |
| REQ-005 | Буква ∉ разблокированных | `KEY_PRESSED` | **wrong** (жизнь + блок 1 с) |
| REQ-006 | `level` ↑ | `NEXT_LEVEL` | Пул строго растёт (префикс `CURRICULUM_ORDER`) |
| REQ-007 | Тот же level + seed + retrySalt | `createLevelContext` | Идентичные начальные очереди |
| REQ-008 | `KeyboardMap` / `ControlMap` | Рендер | Головы и подсветка согласованы с очередями |
| REQ-UI-009 | Любой `playing` | Header | `CurriculumBadge` показывает **список разблокированных букв** (через пробел или чипы) |

### Curriculum order

`CURRICULUM_ORDER` (33 буквы) — **сначала домашний ряд по пальцам, затем верхний/нижний ряды**:

| Level | +буквы | Пальцы / зона | Накопленный пул |
|-------|--------|---------------|-----------------|
| 1 | О А Л В | Указательные + средние (домашний ряд) | 4 |
| 2 | Ы Д | Безымянные (домашний) | 6 |
| 3 | Ф Ж | Мизинцы (домашний) | 8 |
| 4 | П Р | Указательные «внутренние» (домашний) | 10 |
| 5 | К Г | Верхний ряд, указательные | 12 |
| 6 | У Ш | Верхний ряд | 14 |
| 7 | Ц Щ | Верхний ряд | 16 |
| 8 | Й З | Верхний ряд, края | 18 |
| 9 | Ь М | Нижний ряд | 20 |
| 10 | С Б | Нижний ряд | 22 |
| 11 | Ю Ч | Нижний ряд | 24 |
| 12 | Я Э | Нижний ряд | 26 |
| 13 | И Т | Нижний ряд | 28 |
| 14 | Е Н | Верхний ряд, центр | 30 |
| 15 | Х Ъ | Верхний ряд, крайние `[ADDED]` | 32 |
| 16 | Ё | Ё `[ADDED]` | 33 |

Строка для кода (без пробелов):

```
ОАЛВЫДФЖПРКГУШЦЩЙЗЬМСБЮЧЯЭИТЕНХЪЁ
```

Группы `|` в документации:

```
О А Л В | Ы Д | Ф Ж | П Р | К Г | У Ш | Ц Щ | Й З | Ь М | С Б | Ю Ч | Я Э | И Т | Е Н | Х Ъ | Ё
```

**Проверка:** 4 + 15×2 = 34 → последний уровень даёт 33 буквы (Ё одна на level 16); level ≥ 16 — полный алфавит.

### Pure functions

| Function | Ответственность |
|----------|-----------------|
| `CURRICULUM_ORDER` | Константа 33 букв (порядок выше) |
| `getUnlockedLetters(level)` | Префикс длины `min(4 + (level-1)*2, 33)` |
| `getCurriculumStage(level)` | `level` для UI |
| `buildInitialQueues(level, seed)` | 4×3 очереди, INV-001, только unlocked |
| `getRefillPool(level)` | `Set` из `getUnlockedLetters(level)` |
| `assignHeadsToDirections(letters4, seed)` | 4 уникальные головы по направлениям |

### Machine / context

| Field | Change |
|-------|--------|
| `createLevelContext` | `buildInitialQueues` вместо `INITIAL_QUEUES` |
| `applyShiftWithRefill` | Пул = curriculum, не `LETTER_POOL` fixture |
| `level` | Связывает maze (006) и curriculum (009) |

Fixture `INITIAL_QUEUES` **остаётся** для regression-тестов spec 001.

### Non-functional

| ID | Given | When | Then |
|----|-------|------|------|
| NFR-001 | levels 1…16 | unit test | `buildInitialQueues` → `assertUniqueHeads` |
| NFR-002 | levels 1…16 | unit test | Все буквы в очередях ∈ unlocked |
| NFR-003 | 100 seeds × level 1 | test | 20 сдвигов без нарушения INV-001 |

### Edge cases

| ID | Сценарий | Ожидаемое поведение |
|----|----------|---------------------|
| EDGE-001 | `level ≥ 16` | Полный алфавит (33 буквы); новых букв нет |
| EDGE-002 | Не удалось собрать очереди за K попыток | Retry `seed+1`, max 5 |
| EDGE-003 | `RETRY` | Тот же пул; новые очереди (`retrySalt`) |
| EDGE-004 | Level 1 | В очередях только ОАЛВ; на KeyboardMap остальное приглушено |
| EDGE-005 | Level 15 vs 16 | 32 → 33 буквы (Ё одна, не пара) `[ASSUMED]` |

## Out of scope

- Слово / фраза на клетку
- Пробел, QWERTY curriculum
- localStorage отдельно от `level`
- Размер лабиринта / камера (006, 010)
- Статистика по буквам (008)

## Storybook stories (required)

| Component | Story file | States |
|-----------|------------|--------|
| `CurriculumBadge` | `CurriculumBadge.stories.tsx` | `Letters_OALV`, `Letters_10`, `Letters_Full` |
| `CurriculumQueuesPanel` | `CurriculumQueuesPanel.stories.tsx` | `Level1`, `Level5`, `Level10` |
| `GameScreen` | `GameScreen.stories.tsx` | `CurriculumLevel1`, `CurriculumLevel5` |
| `KeyboardMap` | `KeyboardMap.stories.tsx` | `CurriculumLevel1` |

## Assumptions

- `[ASSUMED]` Curriculum stage = `level`; +2 буквы на `NEXT_LEVEL`
- `[ASSUMED]` Длина очереди = 3
- `[ASSUMED]` `buildInitialQueues` seed = `deriveLevelSeed(sessionSeed, level) + retrySalt`
- `[ASSUMED]` Х Ъ Ё добавлены в конец программы (не было в черновике dump — дополнение для полных 33)
- `[ASSUMED]` Level 16: только Ё как «нечётный» финальный шаг (или объединить ХЪЁ в change)

## Constitution compliance

- [x] Pure functions + machine
- [x] Storybook
- [x] Ободряющий тон
- [x] Fixture 001 сохранён

## Verification

```bash
npm run test
npm run storybook
```

## Handoff

Approved → **sdd-plan** → **sdd-tasks** → implement
