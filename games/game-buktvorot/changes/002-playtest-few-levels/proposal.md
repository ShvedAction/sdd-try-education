# Change proposal: Playtest few levels — layout, клавиатура, старт

**ID:** changes/002-playtest-few-levels/  
**Дата:** 2026-06-11  
**Статус:** implemented  
**Источник:** `docs/brain-dumps/003-playtest-few-levels.md`  
**Затрагивает:** `specs/001-core-loop/spec.md`, `docs/sdd/prd.md`, `docs/sdd/ux-principles.md`

## Why

Плейтест после procedural maze (006): игра **играбельна**, но на реальном экране **не влезает** в один viewport, старт **спрятан внизу**, а текущий крест очередей **не даёт** связи «клавиша на клавиатуре → направление движения». Это блокирует понимание core loop у нового игрока сильнее, чем недостаток статистики или мета-прогрессии.

## Классификация пунктов dump

| # | Тема | Тип | Маршрут | Приоритет |
|---|------|-----|---------|-----------|
| 1 | Интерактивная клавиатура с подсветкой | behavioral + UI | **change 002** → spec delta 001 | **P0** |
| 2 | Layout, старт вверху, оверлей/буткемп | behavioral + UI | **change 002** | **P0** |
| 3 | Статистика уровня + строка ввода | new feature | **spec 008-session-stats** | P1 |
| 4 | Учебный набор букв «оалв» → +2; слова на клетку | progression | **spec 009-typing-curriculum** | P1 |
| 5 | Награды, кастомизация, строительство | meta | PRD backlog **US-011** | post-MVP |
| 6 | Квесты, спеллы, блоки, ключи+арифметика | major expansion | PRD backlog **US-012** | post-MVP |
| 7 | Камера следует за игроком на большом поле | architectural | **spec 010-viewport-camera** (+ ADR) | P2 (после роста size) |

## Root cause (текущий UI)

| Замечание | Диагноз |
|-----------|---------|
| Нет карты клавиатуры | `ControlMap` — абстрактный крест букв, не привязан к физическим клавишам ЙЦУКЕН |
| Не влезает, старт внизу | `GameScreenView`: `flex-col`, `max-w-lg`, порядок maze → message → ControlMap → **кнопка Старт** |
| Непонятно как начать | `idle`: только текст + кнопка внизу; нет оверлея «нажми первую букву» |

## What changes (scope change 002)

- **ADDED:** REQ-UI-004 — компонент `KeyboardMap` (или эволюция `ControlMap`): силуэт раскладки, 4 головные буквы подсвечены **цветом направления**; при wrong key — краткая подсветка ошибочной клавиши
- **ADDED:** REQ-UI-005 — layout **двухколоночный** на desktop: слева лабиринт, справа клавиатура + жизни/уровень; на узком экране — stack с приоритетом «лабиринт виден целиком»
- **ADDED:** REQ-UI-006 — **Старт** в header или `LevelStartOverlay` поверх лабиринта; альтернатива: первое нажатие головной буквы = START (без кнопки)
- **ADDED:** REQ-UI-007 — задел под **буткемп**: оверлей с 1–3 шагами перед уровнем 1 (hook для будущих механик)
- **MODIFIED:** ux-principles layout — крест очередей **дополняется или заменяется** клавиатурой на этапе обучения

## Вне scope change 002

- Статистика, typed string (→ 008)
- Учебный пул букв (→ 009)
- Камера (→ 010)
- Награды, квесты (backlog)

## Impact

| Artifact | Action |
|----------|--------|
| PRD | Epic 3 US-007 + backlog US-008–012 (см. обновление prd.md) |
| `specs/001-core-loop/spec.md` | spec-delta UI reqs |
| `docs/sdd/ux-principles.md` | layout, KeyboardMap states |
| ADR | опционально **0006-layout-keyboard-map** если крест полностью заменяем |
| Stories | `KeyboardMap/*`, `GameScreen` +TwoColumn, +LevelStartOverlay, `ControlMap` deprecated или thin wrapper |

## Рекомендуемый порядок после 002

1. `sdd-specify` → **008-session-stats**
2. `sdd-specify` → **009-typing-curriculum** (закрывает open question PRD про пул букв)
3. `sdd-specify` → **010-viewport-camera** когда size растёт с level

## Constitution compliance

- [x] Game logic в machine; UI-only change
- [x] Storybook states обязательны для новых компонентов
- [x] Ободряющий тон в оверлее
- [x] Без localStorage в этом change

## Approval

- [x] User approved proposal (2026-06-11)
- [x] Старт: **кнопка вверху + старт по первой головной букве**
- [x] KeyboardMap: **параллельно** с ControlMap (переходный период)
- [x] Следующий spec после 002: **009-typing-curriculum**
- [x] Constitution compliance checked
