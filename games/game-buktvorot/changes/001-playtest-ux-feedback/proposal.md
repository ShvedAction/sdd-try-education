# Change proposal: Playtest UX — очереди, подсказки, feedback, стили

**ID:** changes/001-playtest-ux-feedback/  
**Дата:** 2026-06-09  
**Статус:** implemented  
**Затрагивает:** `specs/001-core-loop/spec.md`, `docs/sdd/prd.md`, `docs/sdd/ux-principles.md`

## Why

Плейтест первой playable-версии core loop выявил проблемы читаемости UI и расхождение с макетом PRD. Логика machine в целом работает; основные боли — **отображение** очередей/подсказок и **feedback** нажатия. Отдельно — запрос на более читаемый стиль кода для CSS.

## Root cause (разбор кода)

| Замечание | Диагноз | Severity |
|-----------|---------|----------|
| Направление «не то» | Очередь **up** в `ControlMap` рендерится `flex-col` без reverse: голова `Ф` оказывается **дальше** от центра креста, а не ближе (PRD: `[В][Ф][Ф]` — голова у X). Остальные направления в основном верны | bug |
| Очереди «не меняются» | Все `QueueCell` одинаковые — нет визуального выделения головы; сдвиг есть в state, но неочевиден | UX gap |
| Неясно, что нажал | `message` generic («Так держать!») без буквы и стрелки направления | UX gap |
| Подсказки у персонажа | `text-xs` (нарушение ux-principles ≥24px); `absolute -top-8` без `z-index` — соседние клетки grid перекрывают подсказки | bug |
| Tailwind в JSX | Технический долг читаемости; не баг gameplay | architectural |

## What changes

- **ADDED:** REQ-UI-001 — голова очереди визуально выделена на `ControlMap` (размер/рамка/фон)
- **ADDED:** REQ-UI-002 — порядок букв в каждой очереди: голова **ближе к центру** креста (как PRD-макет)
- **ADDED:** REQ-UI-003 — после нажатия краткий feedback: «`А` → вправо» / «`Ф` — стена вверху» / «`Я` — попробуй другую букву»
- **MODIFIED:** REQ-003 / подсказки у персонажа — отдельный слой над сеткой, контрастный фон, размер ≥20px
- **ADDED:** ADR-0005 — подход к стилям (см. варианты ниже)

## Impact

| Artifact | Action |
|----------|--------|
| PRD | US-001 acceptance: визуальная связь очередь↔направление |
| `specs/001-core-loop/spec.md` | delta UI requirements |
| `docs/sdd/ux-principles.md` | DirectionHints, feedback copy |
| ADR | **0005-styling-approach.md** (новый) |
| Stories | `ControlMap` +HeadHighlighted; `MazeView` +HintsOverlay; `GameScreen` +KeyFeedback |
| Machine | Только `message` strings / optional `lastKey` в context `[ASSUMED]` |

## Styling approach — варианты

| Вариант | Суть | Плюсы | Минусы |
|---------|------|-------|--------|
| **A. CSS Modules** | `Component.module.css`, семантические классы `.queueHead`, `.hintBadge` | Привычно, нет длинных строк в JSX, Tailwind можно через `@apply` точечно | Отдельный файл на компонент |
| **B. `cn()` + maps** | `lib/styles/cn.ts` + `mazeViewStyles.bump[direction]` | Остаёмся в utility-классах, короткий JSX | Всё ещё Tailwind-строки, только вынесены |
| **C. cva** | class-variance-authority для вариантов (bump, head cell) | Типобезопасные варианты | +1 dependency |

**Рекомендация для MVP:** **A (CSS Modules)** для `MazeView`, `ControlMap`, `DirectionHints` — максимум читаемости при сохранении Tailwind в проекте через `@apply` в module. **B** для мелочей (одна-две утилиты).

## Tasks

См. [tasks.md](./tasks.md)

## Constitution compliance

- [x] Логика остаётся в machine + pure functions
- [x] Storybook states обновятся
- [x] Ободряющий тон feedback
- [x] Без новых зависимостей (если не выберем cva)

## Approval

- [x] User approved proposal
- [x] Выбран вариант стилей: **A — CSS Modules**
- [x] Constitution compliance checked
