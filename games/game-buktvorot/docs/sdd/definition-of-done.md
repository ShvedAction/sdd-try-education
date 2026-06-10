# Definition of Done — Букворот

## DoD: фича

- [ ] spec.md approved
- [ ] Machine transitions покрыты unit tests
- [ ] Storybook stories из spec — все states
- [ ] `npm run typecheck`, `lint`, `test` green
- [ ] Constitution: логика не в useEffect-хуках

## DoD: MVP игры

- [ ] US-001…US-006 реализованы
- [ ] Процедурный лабиринт с тестом «путь существует»
- [ ] Standalone dev + storybook
- [ ] Export `Game` + types

## DoD: тестирование (ADR-0004)

- [ ] `generateMaze(seed)` — unit tests (проходимость, границы)
- [ ] `gameMachine` — transitions: move, bump, wrongKey, lifeLost, win, inputBlocked
- [ ] `shiftQueue` — pure function tests
- [ ] Storybook: все states из PRD
- [ ] Playwright: один happy path — optional pre-release
