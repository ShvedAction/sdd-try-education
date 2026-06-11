# ADR-0003: Procedural maze in MVP

**Дата:** 2026-06-09  
**Статус:** accepted  
**Реализовано:** spec 006-procedural-maze

## Контекст

Пользователь выбрал процедурную генерацию, не ручные уровни.

## Решение

- **Алгоритм:** recursive backtracker (mulberry32 PRNG)
- **Размер:** 15×15 по умолчанию
- `generateMaze(seed, { size, minPathLength })` → `{ grid, start, finish, shortestPath }`
- **Валидация:** BFS — путь существует и `shortestPath >= minPathLength`
- `getMinPathLength(level) = 12 + level * 2`
- `deriveLevelSeed(sessionSeed, level)` для уровней
- До 5 retry при fail генерации
- Unit test: 100 seeds
- **Storybook:** `Tools/MazeGeneratorPlayground` — изолированная настройка параметров

## Отклонено

- Ручные JSON-уровни в MVP — позже как «кампания»

## Open

- `[TBD]` Усложнение **размера** сетки с level (не только min path)
