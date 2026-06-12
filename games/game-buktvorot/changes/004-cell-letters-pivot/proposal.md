# Change proposal: Pivot — очереди → буквы на всех клетках

**ID:** changes/004-cell-letters-pivot/  
**Дата:** 2026-06-11  
**Статус:** implemented (2026-06-09)  
**Источник:** `docs/brain-dumps/004-cell-letters-idea.md`  
**Затрагивает:** `docs/sdd/prd.md`, `specs/001-core-loop/spec.md`, `specs/009-typing-curriculum/spec.md`, `docs/adr/0008-cell-letter-movement.md`, `docs/sdd/architecture.md`, `docs/sdd/constitution.md` (при archive)

## Why

Плейтест после spec 009: игрок **не успевает** следить за очередями, клавиатурой и подсказками у персонажа.

**Целевая модель (уточнено 2026-06-11):**

- Буквы **на всех проходимых клетках** лабиринта — статически при генерации уровня.
- Ход **по одной соседней букве** за нажатие (не ввод всего пути строкой).
- Поле видно целиком → можно **планировать** маршрут глазами, печатая шаг за шагом.

## Классификация

| Тип | Да |
|-----|-----|
| cosmetic | нет |
| behavioral | да — ввод, движение, UI |
| **architectural** | **да** — ADR-0008, два генератора (maze + label), spec 013 |

## What changes

### REMOVED (после implement spec 013)

- Четыре очереди букв (FR-001, REQ-001…002 spec 001)
- `DirectionHints`, `buildInitialQueues`, shift/refill, `CurriculumQueuesPanel`
- Bump в стену по направлению (v2: ход только на соседнюю floor-клетку по букве)
- Пересчёт букв после хода (черновик v0 ADR)

### ADDED

- **`labelMazeCells(maze, unlocked, seed)`** — буква на каждой floor-клетке; INV-013: у каждой клетки все соседи с **разными** буквами
- **`generateLevel(levelSeed)`** — maze + label, retry label → retry maze
- Ввод: буква на **соседней** клетке → один шаг; wrong если буквы нет среди соседей
- `KeyboardMap` — подсветка букв **текущих соседей** (не всего поля, не очереди)
- `MazeView` — буквы на всех floor-клетках

### MODIFIED (сохраняется)

- `CURRICULUM_ORDER`, `getUnlockedLetters(level)` — ADR-0007
- Процедурный лабиринт — spec 006 (+ опциональный `maxDegree` gate на ранних уровнях)
- Финиш, жизни, wrong key — spec 001/002
- Layout, `KeyboardMap`, bootcamp — change 002

### SUPERSEDED (историчность)

| Артефакт | Статус |
|----------|--------|
| spec 001 | superseded by 013 (очереди — legacy v1) |
| change 003 P1 | отменён |
| ADR-0007 п.4–5 | superseded; пул букв остаётся |

## Два генератора и seed

```
levelSeed
  ├─ hash(levelSeed, "maze", tryM)   → generateMaze
  └─ hash(levelSeed, "label", tryL) → labelMazeCells
```

Сначала retry разметки (K попыток), затем retry лабиринта. Один `levelSeed` → воспроизводимый уровень.

## Impact

| Artifact | Action |
|----------|--------|
| PRD v2 | статическая разметка всего поля, пошаговый ход |
| ADR-0008 | обновлён под полную разметку + INV-013 |
| spec 013 | `sdd-specify` после approval |
| architecture.md | `labelMazeCells`, `cellLabels` в context |

## Migration (spec 013)

1. `labelMazeCells` + `assertLabelingInvariant` (INV-013)
2. `resolveKeyPress(position, char, cellLabels)` — сосед с `char` или wrong
3. Machine: `cellLabels` immutable per level; убрать `queues`
4. Fixture: `coreLoopLabels` для spec 001 parity

## Curriculum: пробел с level 1

- **Порядок:** `О А Л В` → **пробел** → `Ы Д …` (34 символа в `CURRICULUM_ORDER`)
- Пробел на **всех** уровнях (префикс с L1); Space на клавиатуре = обычный ввод
- Зачем: слепая печать + пул 5 на L1 → разметка лабиринта не впритык на 4-way
- Глиф: **mini-spacebar** (`SpaceGlyph`) — approved

## Approval

- [x] Модель: буквы на **всех** floor-клетках, ход **по одной** соседней букве
- [x] Пробел — 5-й символ curriculum с L1, навсегда в пуле
- [x] User approved proposal + ADR-0008 (2026-06-11)
- [x] Глиф пробела: mini-spacebar + подсветка spacebar на KeyboardMap
- [ ] Constitution compliance (при archive)
