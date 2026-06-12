# ADR-0007: Typing curriculum — прогрессия букв

**Дата:** 2026-06-11  
**Статус:** accepted (пул букв); п.4–5 очередей — **superseded by [ADR-0008](0008-cell-letter-movement.md)** после spec 013  
**Реализовано:** spec 009-typing-curriculum  
**Spec:** 009-typing-curriculum

## Контекст

Очереди и refill использовали фиксированный `INITIAL_QUEUES` / `LETTER_POOL` — не подходит для обучения слепой печати. Brain dump и spec 009: старт с **ОАЛВ**, +2 буквы за уровень, порядок по пальцам.

## Решение

1. **`CURRICULUM_ORDER`** — константа 33 букв (домашний ряд по пальцам → верх/низ); см. spec 009 таблицу.  
   **Дополнение (ADR-0008, spec 013):** после `О А Л В` в порядке — **пробел** (` `) как 5-й символ; всего **34** символа в программе. Пробел в пуле с level 1 и на всех уровнях далее.
2. **`getUnlockedLetters(level)`** — префикс `CURRICULUM_ORDER`; длина `min(5 + (level - 1) * 2, 34)` `[AMENDED spec 013]` (было 4…33 в spec 009).
3. **Прогресс curriculum = `level` игры** (NEXT_LEVEL разблокирует буквы).
4. **`buildInitialQueues(level, seed)`** — детерминированная генерация начальных очередей; INV-001; retry до 5.
5. **Refill:** только **curriculum pool** (без `REFILL_SEQUENCES` в runtime) — иначе в ранние уровни попадают неразблокированные буквы.
6. **`resolveKeyPress`** — опциональная проверка `allowedLetters`; буква вне пула → `wrong`.
7. Fixture `coreLoopQueues` **сохраняется** для unit-тестов spec 001.

## Отклонено

- Отдельный `curriculumStage` в localStorage
- Per-direction `REFILL_SEQUENCES` с фильтрацией (сложнее, без выигрыша)
- Слова на клетку (future spec)

## Последствия

- `createLevelContext` и `applyKeyPressOutcome` зависят от `src/lib/curriculum/`
- Level 16 — особый шаг (+1 буква Ё)
- `KeyboardMap` + `CurriculumBadge` показывают разблокированный набор
