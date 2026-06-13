# Change proposal: Статистика уровня + retry того же лабиринта

**ID:** changes/005-session-stats-retry/  
**Дата:** 2026-06-12  
**Статус:** implemented (2026-06-12)  
**Источник:** `docs/brain-dumps/005-session-stats-retry.md`, dump 003 п.3  
**Затрагивает:** `docs/sdd/prd.md`, `specs/002-finish/spec.md`, `specs/008-session-stats/spec.md` (новый), `src/machines/gameMachine.ts`, UI победы/игры

## Why

1. **Плейтест (003):** после уровня нет обратной связи — сколько ошибок, насколько путь оптимален, что напечатал.
2. **Плейтест (012):** 3 жизни мало; нет восстановления во время уровня.
3. **Баг retry:** при `lost` → `RETRY` игра возвращает на **уровень 1** и генерирует **новый** лабиринт (`retrySalt++`), хотя игрок ожидает **тот же** уровень и ту же карту.

## Классификация

| Тип | Да |
|-----|-----|
| cosmetic | частично — лента символов, панель stats |
| behavioral | **да** — lives, retry, накопление stats |
| architectural | нет (расширение context machine) |

## What changes

### ADDED

- **`LevelSessionStats`** в context: счётчики хода, ошибок, streak, timestamps для WPM
- **`TypedTrail`** — UI лента напечатанного (верные / ошибочные стили)
- **`LevelStatsPanel`** — на экране победы: точность, шаги, shortest vs actual
- **`startPosition`** в machine context (для retry без regenerate)
- **`createRetryContext(context)`** — сброс позиции/жизней/stats, **без** `generateLevel`
- **Life restore (вариант A):** `maxLives = 5`; streak 5 correct → +1 life (cap)

### MODIFIED

- **`RETRY`:** тот же `level`, тот же maze (`grid`, `cellLabels`, `retrySalt` без изменений)
- **`LivesIndicator`:** `maxLives = 5` (или из константы)
- **`LevelCompletePanel`:** встраивает / соседствует с `LevelStatsPanel`
- **`applyKeyPressOutcome`:** обновляет stats + streak restore
- **PRD US-005, US-008** — новые acceptance criteria

### REMOVED / deprecated

- Поведение `RETRY` → level 1 + `retrySalt++` (баг, не фича)
- Метрика «bump в стену» в stats (v2 N/A)

## Retry и seed — ответ на вопрос игрока

| Вопрос | Решение |
|--------|---------|
| Перегенерировать уровень на retry? | **Нет.** `grid` + `cellLabels` уже в context. |
| Нужен тот же seed? | Достаточно **не вызывать** `generateLevel` и **не менять** `retrySalt`. |
| Когда regenerate? | Только `START` (новая сессия), `NEXT_LEVEL`, или явное «другой лабиринт» `[OUT OF SCOPE MVP]` |

Добавить в context при старте уровня: `startPosition`, `shortestPath` (из `generateLevel`).

## Жизни — варианты (нужен выбор)

**Рекомендация (A):** cap **5** + восстановление за **5** верных нажатий подряд.

Альтернативы: см. brain dump 005. Можно комбинировать A + D (первая ошибка бесплатна) — **не рекомендуем** без отдельного плейтеста (размывает feedback wrong key).

## Impact

| Область | Риск |
|---------|------|
| Machine context | +поля stats, startPosition, shortestPath |
| Tests | `gameMachine.test` RETRY на level 2, same grid |
| Storybook | TypedTrail, LevelStatsPanel stories |
| Child UX | больше попыток → меньше фрустрации |

## Approval

- [x] Retry: тот же level + maze в памяти, без `retrySalt++`
- [x] Жизни: вариант **A** (5 max, streak 5 → +1 life)
- [x] Stats MVP: лента + панель на победе (без WPM-графика)
- [x] User approved proposal (2026-06-12)
