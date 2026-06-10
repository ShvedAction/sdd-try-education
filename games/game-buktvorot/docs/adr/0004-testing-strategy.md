# ADR-0004: Testing strategy

**Дата:** 2026-06-09  
**Статус:** accepted

## Пирамида

| Уровень | Инструмент | Что тестируем | Когда |
|---------|------------|---------------|-------|
| Unit | Vitest | `generateMaze`, BFS, `shiftQueue`, `resolveKeyPress`, machine transitions | Каждая фича, DoD |
| Component | Vitest + RTL | `LivesIndicator`, keyboard → send mock | Критичный UI |
| Visual/behavior | Storybook | Все states из PRD, bump, blocked, win | Inner loop агента |
| E2E | Playwright | Один happy path: старт → финиш | Pre-release, optional MVP |

## Правила

1. **Game logic без React** — тесты в `src/lib/**/*.test.ts`, `src/machines/*.test.ts`
2. **Не тестировать implementation detail React** — тестировать machine + pure functions
3. **Storybook ≠ замена unit** — stories для визуала, machine tests для правил
4. **Процедурный лабиринт** — property-style: ∀ seed ∈ sample → path exists
5. **Keyboard** — unit test `mapKeyToChar` для ЙЦУКЕН sample keys

## Coverage

- MVP target: ≥ 80% lines в `src/lib/` и `src/machines/` `[ASSUMED]`
- Не гнаться за 100% в UI components

## CI `[TBD]`

```bash
npm run typecheck && npm run lint && npm run test && npm run build-storybook
```

## Mock strategy

- `localStorage` — vitest mock
- Timer inputBlocked — fake timers в machine tests
- Audio `[TBD]` — mock Howl/Web Audio
