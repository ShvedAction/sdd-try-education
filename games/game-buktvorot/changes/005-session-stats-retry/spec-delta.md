# Spec delta: 002-finish + PRD (session stats)

**Change:** changes/005-session-stats-retry  
**Targets:** `specs/002-finish/spec.md`, `docs/sdd/prd.md`, новый `specs/008-session-stats/spec.md`

## ADDED — spec 008-session-stats

См. полный черновик `specs/008-session-stats/spec.md`.

Кратко:

- REQ-008a…e — сбор `LevelSessionStats` в machine
- REQ-008f…h — `TypedTrail` во время игры
- REQ-008i…m — `LevelStatsPanel` на `won`
- REQ-008n…q — lives cap + streak restore
- REQ-008r…t — `RETRY` same level, same maze, reset stats

## MODIFIED — spec 002-finish

### REQ-003 (NEXT_LEVEL)

- При `NEXT_LEVEL`: `shortestPath` и `startPosition` из нового `generateLevel`; **stats сброс**

### REQ-002 (won screen)

- Показывать `LevelStatsPanel` с итогами уровня

## MODIFIED — PRD

### US-005 (жизни)

- [ ] Given max 5 жизней, When streak 5 correct, Then +1 жизнь (до cap)
- [ ] Given `lost`, When RETRY, Then тот же `level`, тот же лабиринт, позиция на старте, жизни полные

### US-008 (новый)

- [ ] Given уровень в `playing`, When печатаю, Then вижу ленту символов
- [ ] Given `won`, When экран победы, Then статистика: шаги, ошибки, точность, путь vs shortest

### FR table

| ID | Требование | Статус |
|----|------------|--------|
| **FR-014** | Лента напечатанного на уровне | Must — spec 008 |
| **FR-015** | Панель статистики на победе | Must — spec 008 |
| **FR-016** | RETRY того же уровня без regenerate | Must — spec 008 |
| **FR-017** | Lives cap 5 + streak restore | Must — spec 008 |

## REMOVED behavior

- `RETRY` с `createLevelContext(1, sessionSeed, retrySalt + 1)` — заменить на `createRetryContext`

## Storybook (ADDED)

| Component | States |
|-----------|--------|
| `TypedTrail` | Empty, MixedCorrectWrong, LongTrail |
| `LevelStatsPanel` | PerfectRun, WithErrors, LongPath |
| `GameScreen` | LevelCompleteWithStats, RetrySameLevel |
