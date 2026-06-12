# Constitution: Букворот (@edu/game-buktvorot)

**Версия:** 1.0.0  
**Дата:** 2026-06-09  
**Тип репозитория:** `game`  
**Пакет:** `@edu/game-buktvorot`  
**Статус:** approved

## Назначение

Браузерная игра для обучения слепой печати (7–9 лет): 2D лабиринт + клавиатурное управление буквами на клетках (spec 013).

## Неприкосновенные принципы

### 1. Spec-driven

Без approved `spec.md` — не писать feature code.

### 2. Game logic outside React

- Правила движения, очередей, жизней, коллизий — **XState machine** + pure functions
- React — рендер и `send(event)`; **не** бизнес-логика в `useEffect`
- Один `GameProvider` с `useMachine`; дети через context

### 3. Keyboard-first

- Управление только клавиатурой (мышь — опционально для меню)
- MVP: русская раскладка **ЙЦУКЕН**; QWERTY — `[TBD]` позже

### 4. Feedback rules

| Событие | Поведение |
|---------|-----------|
| Буква соседней клетки (вкл. пробел) | Шаг на эту клетку |
| Буква не среди соседей / не из пула | −1 жизнь, блок ввода 1 с |
| Жизни = 0 | Экран retry (ободряющий, без «проиграл») |

Bump в стену **не используется** (spec 013): ход только на соседнюю floor-клетку.

### 5. Privacy & child UX

- No PII, localStorage прогресс
- Ободряющий тон для 7–9 лет
- WCAG AA, touch не primary (desktop/laptop focus)

### 6. Storybook contract

Состояния: maze с буквами на клетках, neighbor highlight на KeyboardMap, lives, win, blocked input, bootcamp L1.

### 7. Standalone

`npm run dev`, `npm run storybook`, `npm run test` — без orchestrator.

### 8. Tech stack

TypeScript strict, React, Vite, XState v5, Tailwind, Vitest, Storybook 8. Артефакты — русский; code — английский.

### 9. Testing (см. ADR-0004)

- Unit: machine transitions, maze collision, queue shift, procedural generator invariants
- Storybook: UI states
- Playwright E2E — опционально перед релизом

## Non-goals (MVP)

- Английская QWERTY
- Мультиплеер, аккаунты, облачный прогресс
- Ручные авторские уровни (только процедурные)
- Мобильная on-screen клавиатура
- Orchestrator integration (export `Game` готов, protocol `[TBD]`)

## Governance

- Архитектура — ADR в `docs/adr/`
- Изменения после v0.1 — `sdd-maintain` + `changes/`
