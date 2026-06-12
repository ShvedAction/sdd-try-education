# Spec: Core loop — очереди, движение, жизни, стена

**ID:** 001-core-loop  
**PRD ref:** Epic 1 — US-001, US-002, US-003, US-005; FR-001…FR-004 (v1)  
**Дата:** 2026-06-09  
**Статус:** approved (legacy v1) — **superseded by `specs/013-cell-letters`** после implement change 004 ([ADR-0008](../../docs/adr/0008-cell-letter-movement.md))

## Overview

Реализовать игровой цикл «Букворот»: игрок печатает головные буквы четырёх очередей, персонаж двигается по сетке, сталкивается со стенами без потери жизни, теряет жизнь при неверной букве с блокировкой ввода 1 с. Вся логика — в XState machine и pure functions; UI только отображает состояние.

Для этой фичи используется **фиксированный тестовый лабиринт** (fixture), не процедурная генерация (US-006).

## User stories (в scope)

### US-001: Движение по верной букве

**Как** ученик 7–9 лет, **я хочу** нажать букву направления, **чтобы** персонаж сдвинулся на одну клетку.

### US-002: Стена

**Как** ученик, **я хочу** видеть, что путь закрыт, **чтобы** попробовать другое направление.

### US-003: Неверная буква

**Как** ученик, **я хочу** мягкое наказание за ошибку, **чтобы** учиться точности.

### US-005: Жизни

**Как** ученик, **я хочу** видеть жизни, **чтобы** понимать оставшиеся попытки.

## Requirements

### Functional

| ID | Given | When | Then |
|----|-------|------|------|
| REQ-001 | Игра в состоянии `playing`, голова очереди `up` = `Ф`, клетка сверху — пол | Игрок нажимает `Ф` | Позиция сдвигается на 1 вверх; очередь `up` сдвигается (голова убрана); подсказки обновлены |
| REQ-002 | То же для `down`, `left`, `right` | Нажата соответствующая головная буква | Движение и сдвиг только этой очереди |
| REQ-003 | Подсказки у персонажа (`DirectionHints`) | Любое изменение очередей | 4 подсказки = 4 головы; overlay над grid, не внутри клетки |
| REQ-004 | Впереди стена | Нажата верная головная буква этого направления | Bump-фидбек; позиция и очереди **не** меняются; жизни **не** меняются |
| REQ-005 | Нажата буква, не совпадающая ни с одной из 4 голов | Обработка `KEY_PRESSED` | `lives -= 1`; переход в `inputBlocked` на 1000 ms; очереди и позиция не меняются |
| REQ-006 | `inputBlocked` | Прошло 1000 ms | Возврат в `playing` (если `lives > 0`) |
| REQ-007 | `lives === 0` после REQ-005 | Блок завершён | Переход в `lost`; сообщение ободряющее (без «проиграл») |
| REQ-008 | `lost` | Игрок нажимает «Попробовать снова» / `RETRY` | `lives = 3`; позиция = старт fixture; очереди = начальные; `playing` |
| REQ-009 | Старт уровня | `START` / начало игры | `lives = 3`; позиция = старт fixture; очереди = начальный набор |
| REQ-010 | Любой момент игры | Проверка очередей | **Головы 4 направлений попарно различны** (одна нажатая буква → одно направление) |
| REQ-011 | Сдвиг очереди после верного хода | Голова снята, в хвост добавляется новая буква | Новая буква **не встречается** ни в одной из **трёх других** очередей (нигде в их списках); **внутри своей** очереди повтор допустим |

### UI (changes/001-playtest-ux-feedback)

| ID | Given | When | Then |
|----|-------|------|------|
| REQ-UI-001 | Карта управления | Любой момент `playing` | Головная буква визуально отличима от хвоста |
| REQ-UI-002 | Крест очередей | Рендер | Голова ближе к центру: up — низ колонки, down — верх, left — справа, right — слева |
| REQ-UI-003 | move / bump / wrong | `KEY_PRESSED` | `message` содержит нажатую букву и направление |
| REQ-UI-004 | Подсказки у персонажа | Рендер лабиринта | `DirectionHints` поверх сетки, z-index, контрастный бейдж, шрифт ≥20px |
| REQ-UI-005 | `KeyboardMap` | `playing` / `idle` | Схема ЙЦУКЕН; головные буквы — цвет направления; wrong key flash |
| REQ-UI-006 | Layout | viewport ≥768px | Лабиринт слева, `ControlMap` + `KeyboardMap` справа; старт в header |
| REQ-UI-007 | Старт уровня | `idle` | Кнопка в header **и** первая головная буква → `START`; `LevelStartOverlay` |
| REQ-UI-008 | Bootcamp | level 1, первая сессия | `BootcampOverlay` 1–3 шага, skippable (change 002) |

### Правило уникальности букв между очередями

**Проблема:** если у `up` и `right` голова `А`, игрок нажимает `А` — неоднозначность.

**Решение (не приоритет направлений):**

1. **Между очередями:** букву нельзя положить в очередь `Q`, если она уже есть в любой из остальных трёх очередей (в любом месте списка).
2. **Внутри одной очереди:** повторы разрешены (`Ф, В, Ф` в `up` — ок).

**Инвариант INV-001:** в любой момент `head(up)`, `head(down)`, `head(left)`, `head(right)` — четыре разные буквы (следствие правила при корректном refill).

**При сдвиге:** `shiftQueueWithRefill(queues, direction, letterPool)`:

- снять голову направления `direction`;
- выбрать следующую букву из `letterPool`, удовлетворяющую правилу (1);
- добавить в хвост этой очереди;
- если подходящей буквы нет — `[ASSUMED]` взять из расширенного пула / заранее заданная последовательность в fixture (не падать).

### Edge cases

| ID | Сценарий | Ожидаемое поведение |
|----|----------|---------------------|
| EDGE-001 | Нажатие во время `inputBlocked` | Игнорировать (не двойной штраф) |
| EDGE-002 | Нажатие в `idle` / `lost` (кроме RETRY UI) | Игнорировать |
| EDGE-003 | Две головы с одной буквой | **Недопустимо** — нарушение INV-001; тесты/инициализация обязаны отклонять такое состояние |
| EDGE-004 | Очередь из 1 буквы, после сдвига нужен refill | Добавить букву по REQ-011; длина очереди после сдвига сохраняется (constant size 3 `[ASSUMED]`) |
| EDGE-005 | Удержание клавиши (key repeat) | Один шаг на одно физическое нажатие; repeat игнорировать `[ASSUMED]` |
| EDGE-006 | Неизвестная клавиша (нет в mapKeyToChar) | Игнорировать, без штрафа |

### Observable UI (производные от machine context)

| Поле context | Назначение |
|--------------|------------|
| `position` | `{ x, y }` на сетке fixture |
| `queues` | 4 очереди букв |
| `lives` | 0…3 |
| `bumpDirection` | `up` \| `down` \| `left` \| `right` \| `null` — кратковременно при REQ-004 |
| `message` | Статус для ученика (русский) |
| `status` | Дублирует machine state для UI |

## Pure functions (контракт, без React)

| Function | Ответственность |
|----------|-----------------|
| `resolveKeyPress(char, queues, position, grid)` | → `{ type: 'move' \| 'bump' \| 'wrong' \| 'ignore', direction? }` — ровно одно `direction` при совпадении с головой |
| `getLettersInOtherQueues(queues, direction)` | Все буквы в 3 очередях ≠ `direction` |
| `canAppendLetter(queues, direction, letter)` | `letter` ∉ других очередей |
| `shiftQueueWithRefill(queues, direction, nextLetter)` | Сдвиг + хвост; `nextLetter` проходит `canAppendLetter` |
| `assertUniqueHeads(queues)` | Dev/test: бросает или возвращает false при нарушении INV-001 |
| `shiftQueue(queue)` | Низкоуровневый slice; использовать только внутри refill |
| `canMove(grid, position, direction)` | Уже есть |
| `getQueueHeads(queues)` | → подсказки для UI |
| `getQueueDisplayOrder(direction, queue)` | Порядок букв на `ControlMap` (голова у центра) |
| `formatKeyFeedback(char, type, direction?)` | Текст feedback для `message` |

Unit tests обязательны для `resolveKeyPress`, `canAppendLetter`, `shiftQueueWithRefill`, `assertUniqueHeads`, `getQueueDisplayOrder`, `formatKeyFeedback`, machine transitions (ADR-0004). Стили: ADR-0005 (CSS Modules).

## Test maze fixture

Фиксированная сетка `7×7` в `src/lib/maze/fixtures/coreLoopMaze.ts`:

- Старт `(1, 1)`, несколько коридоров, стена в `(1, 0)` над стартом для теста bump
- Финиш `(5, 5)` — **рендер звезды**, но переход `won` — **out of scope** (spec 002)
- Не зависит от `generateMaze` (US-006)

## Machine states (XState)

```
idle → playing (START или KEY_PRESSED) → inputBlocked → playing
playing → lost (lives === 0)
lost → playing (RETRY)
```

События: `START`, `KEY_PRESSED`, `RETRY`, `INPUT_UNBLOCKED` (after 1000ms), `BUMP_END` (сброс bumpDirection ~300ms `[ASSUMED]`).

## Out of scope

- US-004: экран победы, переход `won`, следующий уровень → **spec 002-finish**
- US-006: процедурная генерация лабиринта
- FR-006: localStorage прогресс
- FR-007: звук
- Умный генератор букв из учебной программы (пока фиксированный `letterPool` в fixture)
- Раскладка QWERTY

## Storybook stories (required)

| Component / Scenario | Story file | States / names |
|---------------------|------------|----------------|
| ControlMap | `ControlMap.stories.tsx` | `Default`, `HeadHighlighted`, `InputBlocked` |
| DirectionHints | (в MazeView) | через `HintsVisible` |
| MazeView | `MazeView.stories.tsx` | `Playing`, `HintsVisible`, `BumpUp`…`BumpLeft` |
| LivesIndicator | `LivesIndicator.stories.tsx` | `Lives3`, `Lives2`, `Lives1`, `Lives0` |
| KeyboardMap | `KeyboardMap.stories.tsx` | `Default`, `HeadsHighlighted`, `WrongKeyFlash`, `InputBlocked` |
| BootcampOverlay | `BootcampOverlay.stories.tsx` | `Step1` |
| GameScreen | `GameScreen.stories.tsx` | `TwoColumnPlaying`, `LevelStartOverlay`, `NarrowViewport`, + feedback states |

Stories используют **mock context** или props, без полной machine, где возможно — для изоляции UI.

## Non-goals

- Анимация частиц, звёздный confetti
- Таймер на уровень
- Мобильная клавиатура

## Assumptions

- `[ASSUMED]` Начальные очереди как в макете, **сразу удовлетворяют** REQ-010 и правилу (1)
- `[ASSUMED]` Постоянная длина очереди = 3; каждый сдвиг сопровождается refill в хвост
- `[ASSUMED]` `letterPool` для refill — заготовленный список в fixture, не случайный
- `[ASSUMED]` Bump визуально 300 ms, затем `bumpDirection = null`
- `[TBD]` Точный набор букв при исчерпании очереди (US-006+)

## Constitution compliance

- [x] Логика в machine + pure functions
- [x] Keyboard ЙЦУКЕН via `mapKeyToChar`
- [x] Ободряющие сообщения при `lost`
- [x] Storybook states перечислены

## Verification (DoD для фичи)

```bash
npm run typecheck
npm run test    # + gameMachine.test.ts, resolveKeyPress.test.ts
npm run lint
npm run storybook  # все stories из таблицы
```

## Handoff

Approved → **sdd-plan** → **sdd-tasks** → implement
