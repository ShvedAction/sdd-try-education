# ADR-0003: Procedural maze in MVP

**Дата:** 2026-06-09  
**Статус:** accepted

## Контекст

Пользователь выбрал процедурную генерацию, не ручные уровни.

## Решение

- `generateMaze(seed)` → grid `Cell[][]` (wall | floor)
- Фиксированные start (top-left area) и finish (bottom-right area) на полу
- Post-validation: BFS path exists
- Unit test: 100 random seeds all passable
- Размер MVP: 15×15 `[ASSUMED]`, уточнить в sdd-specify

## Отклонено

- Ручные JSON-уровни в MVP — позже как «кампания»

## Open

- `[TBD]` Усложнение с номером уровня (больше стен, длиннее путь)
