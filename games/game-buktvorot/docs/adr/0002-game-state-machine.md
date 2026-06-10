# ADR-0002: Game state in XState, not hooks

**Дата:** 2026-06-09  
**Статус:** accepted

## Контекст

Риск размазать логику по `useEffect` в hooks при клавиатурном вводе, таймере блока и жизнях.

## Решение

- Вся игровая логика в `gameMachine` (XState v5)
- Один `useMachine` в `GameProvider`
- `inputBlocked` — состояние machine с `after: 1000` → playing
- Pure functions вызываются из `assign` actions
- `useGame()` context — только `{ state, send }`, без бизнес-правил

## Последствия

- Hooks папка не обязательна; допустимы только `useKeyboard` → `send(KEY_PRESSED)`
