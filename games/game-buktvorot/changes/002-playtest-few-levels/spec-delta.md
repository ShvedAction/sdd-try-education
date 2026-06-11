# Spec delta: 001-core-loop (UI)

**Change:** changes/002-playtest-few-levels  
**Target:** `specs/001-core-loop/spec.md`

## ADDED

### REQ-UI-004 — KeyboardMap

**Given** игра в `playing` или `idle` (до старта),  
**When** рендерится экран,  
**Then** видна схема клавиатуры ЙЦУКЕН (desktop), головные буквы четырёх направлений подсвечены цветом направления; остальные клавиши приглушены.

**Given** неверная буква,  
**When** `inputBlocked`,  
**Then** нажатая клавиша кратко подсвечена как ошибка (≠ наказание цветом жизней).

### REQ-UI-005 — Two-column layout

**Given** viewport ≥ 768px,  
**When** `GameScreen`,  
**Then** лабиринт слева, панель управления (клавиатура + статус) справа; всё без вертикального скролла на типичном laptop.

**Given** узкий viewport,  
**Then** stack: лабиринт → клавиатура; кнопки действий не ниже fold.

### REQ-UI-006 — Level start discoverability

**Given** `idle`,  
**When** экран открыт,  
**Then** призыв к действию виден без скролла (overlay или кнопка Старт в header).

**Given** overlay / «старт по букве» `[ASSUMED: выбор при approval]`,  
**When** игрок нажимает головную букву любого направления,  
**Then** `START` и переход в `playing`.

### REQ-UI-007 — Bootcamp hook

**Given** уровень 1, первый визит в сессии `[ASSUMED]`,  
**When** перед `playing`,  
**Then** опциональный оверлей 1–3 шага (текст + подсветка на KeyboardMap); пропускается по Esc или «Понятно».

## MODIFIED

### US-001 acceptance

- Подсказки у персонажа **и** на KeyboardMap согласованы с головами очередей
- Игрок понимает **физическую** клавишу для каждого направления без чтения креста

## Storybook (ADDED)

| Component | Story file | States |
|-----------|------------|--------|
| `KeyboardMap` | `KeyboardMap.stories.tsx` | Default, HeadsHighlighted, WrongKeyFlash, InputBlocked |
| `GameScreen` | `GameScreen.stories.tsx` | TwoColumnPlaying, LevelStartOverlay, NarrowViewport |

## REMOVED

- Нет удаления логики; `ControlMap` может остаться как legacy story до archive
