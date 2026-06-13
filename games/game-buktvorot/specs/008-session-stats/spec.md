# Spec: Session stats — статистика уровня, жизни, retry

**ID:** 008-session-stats  
**PRD ref:** US-008; FR-014…FR-017; Epic 3 (плейтест)  
**Change:** [changes/005-session-stats-retry](../../changes/005-session-stats-retry/) (approved)  
**Зависит от:** `specs/013-cell-letters`, `specs/002-finish`  
**Дата:** 2026-06-12  
**Статус:** implemented (MVP 2026-06-12; v1.1 WPM 2026-06-13)

## Overview

Добавить **обратную связь по прохождению уровня**: во время игры — лента напечатанных символов; на победе — панель статистики (точность, ошибки, длина пути vs кратчайший). Исправить **retry после проигрыша**: тот же номер уровня и **тот же** лабиринт из памяти (без `generateLevel`). Расширить модель **жизней**: больше запас и восстановление за серию правильных нажатий.

## User stories

### US-008: Статистика и лента ввода

**Как** ученик, **я хочу** видеть, что я напечатал, и итоги уровня, **чтобы** понимать прогресс и учиться на ошибках.

### US-008b: Retry того же уровня

**Как** ученик, **я хочу** после проигрыша попробовать **тот же** лабиринт снова, **чтобы** не терять прогресс по уровням и не учить новую карту с нуля.

### US-008c: Жизни с восстановлением

**Как** ученик, **я хочу** больше попыток и награду за серию без ошибок, **чтобы** обучение не ощущалось слишком жёстким.

## Requirements

### Functional — статистика

| ID | Given | When | Then |
|----|-------|------|------|
| REQ-008a | `playing`, уровень начат | Каждый `KEY_PRESSED` с исходом move/wrong | Запись в `typedLog`: `{ char, correct, atMs }` |
| REQ-008b | `playing` | Успешный move | `stats.moves++`, `stats.correctKeys++`, обновить streak |
| REQ-008c | `playing` | wrong key | `stats.wrongKeys++`, streak = 0 |
| REQ-008d | Уровень создан | `generateLevel` / `createLevelContext` | В context: `shortestPath`, `startPosition` |
| REQ-008e | `won` | Рендер | `accuracy = correctKeys / (correctKeys + wrongKeys)`; `steps = moves`; `shortestPath` из context |

### Functional — UI лента

| ID | Given | When | Then |
|----|-------|------|------|
| REQ-008f | `playing` или `inputBlocked` | `GameScreen` | Видна `TypedTrail` с символами по порядку |
| REQ-008g | Запись `correct: false` | Рендер символа | Приглушённый / зачёркнутый стиль (не как верные) |
| REQ-008h | `idle` / `won` / `lost` | Рендер | Лента скрыта или пуста `[ASSUMED: скрыта до playing]` |

### Functional — UI панель победы

| ID | Given | When | Then |
|----|-------|------|------|
| REQ-008i | `won` | `LevelCompletePanel` | Блок `LevelStatsPanel`: шаги, ошибки, точность % |
| REQ-008j | `won` | stats | Показать `shortestPath` и фактические `moves`; опционально «+N лишних шагов» |
| REQ-008k | `won` | WPM | Средняя скорость (зн/мин) по всему `typedLog` |
| REQ-008l | `won` | График скорости | `SpeedSparkline` по rolling series |
| REQ-008l2 | `playing` | Текущая скорость | `TypingSpeedIndicator`; rolling window из `wpmConfig` |
| REQ-008m | Child UX | Тексты | Простые формулировки, без «провал» |

### Functional — жизни

| ID | Given | When | Then |
|----|-------|------|------|
| REQ-008n | Старт уровня / RETRY | init | `lives = MAX_LIVES` (константа **5**) |
| REQ-008o | `playing`, `lives < MAX_LIVES` | `correctStreak` достигает **5** | `lives++`, streak сброс для следующего бонуса |
| REQ-008p | `lives === MAX_LIVES` | streak milestone | Жизни не растут выше cap |
| REQ-008q | wrong key | обработка | −1 жизнь (как US-003); streak = 0 |

Константы (config):

```typescript
export const MAX_LIVES = 5;
export const STREAK_FOR_LIFE = 5;
```

### Functional — retry

| ID | Given | When | Then |
|----|-------|------|------|
| REQ-008r | `lost`, `level = N` | `RETRY` | `level` остаётся **N** |
| REQ-008s | `lost` | `RETRY` | `grid`, `cellLabels`, `finishPosition`, `sessionSeed`, `retrySalt` **без изменений** |
| REQ-008t | `lost` | `RETRY` | `position = startPosition`; `lives = MAX_LIVES`; stats/typedLog сброс; **не** вызывать `generateLevel` |
| REQ-008u | `NEXT_LEVEL` | переход | Новый `generateLevel`; `retrySalt = 0`; stats сброс |

### Non-functional

| ID | Given | When | Then |
|----|-------|------|------|
| NFR-008a | `gameMachine.test` | RETRY на level 2 | `level === 2`, `grid` идентичен до lost |
| NFR-008b | `gameMachine.test` | 5 correct streak | `lives` увеличивается на 1 |
| NFR-008c | Storybook | TypedTrail, LevelStatsPanel | Все states из spec-delta |

### Invariants

| ID | Инвариант |
|----|-----------|
| INV-008 | `typedLog` append-only в рамках попытки уровня |
| INV-009 | `shortestPath` фиксирован на уровень (из генерации) |
| INV-010 | RETRY не меняет `cellLabels` / `grid` |

### Edge cases

| ID | Сценарий | Ожидание |
|----|----------|----------|
| EDGE-008a | Победа с 0 wrong | accuracy 100% |
| EDGE-008b | RETRY после lost на level 5 | level 5, тот же лабиринт |
| EDGE-008c | Streak 4 → wrong → streak 0 | Бонус жизни не выдан |
| EDGE-008d | Пробел в typedLog | Отображать как `SpaceGlyph` mini или «␠» |
| EDGE-008e | `idle` KEY_PRESSED старт | stats начинаются с первого нажатия |

## Data model

```typescript
export interface TypedEntry {
  char: string;
  correct: boolean;
  atMs: number;
}

export interface LevelSessionStats {
  moves: number;
  correctKeys: number;
  wrongKeys: number;
  correctStreak: number;
  typedLog: readonly TypedEntry[];
}

// GameMachineContext additions:
// startPosition: Position;
// shortestPath: number;
// stats: LevelSessionStats;
```

## Machine events

Без новых events. `RETRY` и `KEY_PRESSED` обрабатываются с обновлёнными actions.

## Components

| Component | Ответственность |
|-----------|-----------------|
| `TypedTrail` | Горизонтальная лента символов |
| `TypingSpeedIndicator` | Текущая скорость (rolling CPM) во время игры |
| `SpeedSparkline` | Мини-график скорости на победе |
| `LevelStatsPanel` | Цифры и короткие подписи на `won` |
| `LivesIndicator` | `maxLives={MAX_LIVES}` |
| `createRetryContext` | pure: сброс попытки без regenerate |

## Storybook

| Story | Смысл |
|-------|-------|
| `TypedTrail/Empty` | До первого нажатия |
| `TypedTrail/MixedCorrectWrong` | Стили ошибок |
| `LevelStatsPanel/PerfectRun` | 100%, moves === shortest |
| `LevelStatsPanel/WithErrors` | wrong > 0 |
| `GameScreen/LevelCompleteWithStats` | won + панель |
| `GameScreen/LostThenRetry` | документация UX retry |

## Out of scope

- localStorage история stats-сессий (только unlock в 014)
- Кнопка «другой лабиринт» (`retrySalt++`) — отдельный change
- Изменение правил wrong key (1 с блок) — остаётся из spec 001/013

## Open questions

- [x] `[APPROVAL]` Вариант жизней **A** (5 + streak 5)
- [x] `[APPROVAL]` RETRY same maze in memory
- [x] `[APPROVAL]` Stats MVP без WPM-графика → v1.1 добавлен rolling + sparkline
- [ ] `[ASSUMED]` Лента под лабиринтом на desktop; на узком — сворачиваемая
- [ ] `[TBD]` Показывать ли +1 жизнь анимацией при streak bonus

## REQ traceability

| PRD | Spec |
|-----|------|
| US-008 | REQ-008a…m |
| US-005 amend | REQ-008n…q, REQ-008r…t |
| FR-014…017 | см. spec-delta |
