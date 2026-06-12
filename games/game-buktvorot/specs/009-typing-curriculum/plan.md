# Plan: Typing curriculum — US-009

**Spec:** [spec.md](./spec.md)  
**ADR:** [0007-typing-curriculum.md](../../docs/adr/0007-typing-curriculum.md)  
**Дата:** 2026-06-11  
**Статус:** approved

## Constitution check

- [x] Логика в `src/lib/curriculum/` + правки machine context / `applyKeyPressOutcome`
- [x] Storybook: `CurriculumBadge`, `CurriculumQueuesPanel`, `GameScreen`, `KeyboardMap`
- [x] Standalone, без новых npm-зависимостей
- [x] Fixture `INITIAL_QUEUES` сохранён для тестов 001

## Technical approach

### Curriculum lib

Новый модуль `src/lib/curriculum/`:

```typescript
// curriculumOrder.ts
export const CURRICULUM_ORDER = ['О','А','Л','В', ...] as const;

// getUnlockedLetters.ts
export function getUnlockedLetters(level: number): string[]
export function getUnlockedLetterCount(level: number): number
export function getRefillPool(level: number): string[]  // same order as curriculum prefix

// assignHeadsToDirections.ts
export function assignHeadsToDirections(
  heads: [string, string, string, string],
  seed: number,
): DirectionQueues  // only [0] of each direction set; tails empty

// buildInitialQueues.ts
export function buildInitialQueues(level: number, seed: number): DirectionQueues
```

**`buildInitialQueues` алгоритм:**

1. `unlocked = getUnlockedLetters(level)`; если `unlocked.length < 4` → throw
2. PRNG = `createSeededRandom(seed)` (reuse `prng.ts`)
3. Выбрать 4 головы: если `unlocked.length === 4` — все четыре; иначе — 4 случайные из unlocked (Fisher–Yates / shuffle)
4. `assignHeadsToDirections(heads, seed)` → начальные головы по up/down/left/right
5. Для каждой очереди дополнить до длины 3: `pickNextLetter` с **пустым sequence** и `pool = unlocked`
6. `assertUniqueHeads` + проверка всех букв ∈ unlocked
7. Fail → retry `seed + attempt`, max 5 (как `generateMaze`)

### Refill (runtime)

`applyKeyPressOutcome` / `applyShiftWithRefill`:

```typescript
const EMPTY_SEQUENCES: Record<Direction, string[]> = {
  up: [], down: [], left: [], right: [],
};
applyShiftWithRefill(queues, cursors, dir, EMPTY_SEQUENCES, getRefillPool(context.level));
```

`REFILL_SEQUENCES` остаётся в fixture только для старых unit-тестов `pickNextLetter`.

### resolveKeyPress

Добавить опциональный параметр:

```typescript
resolveKeyPress(char, queues, position, grid, allowedLetters?: ReadonlySet<string>)
```

Если `allowedLetters` задан и `char ∉ allowedLetters` → `wrong` (до проверки голов).

`applyKeyPressOutcome` передаёт `new Set(getUnlockedLetters(context.level))`.

### createLevelContext

```typescript
const queueSeed = deriveLevelSeed(sessionSeed, level) + retrySalt;
const queues = buildInitialQueues(level, queueSeed);
// вместо INITIAL_QUEUES
```

### UI

| Компонент | Изменение |
|-----------|-----------|
| `CurriculumBadge` | Header: чипы/строка букв из `getUnlockedLetters(level)` |
| `GameScreenView` | Рендер badge рядом с уровнем |
| `GameContext` | Проброс `unlockedLetters` (derived) |
| `KeyboardMap` | Prop `unlockedLetters?: string[]` — ключи из пула чуть ярче; головы — цвет направления |
| `CurriculumQueuesPanel` | Storybook-only: визуал `buildInitialQueues(level, seed)` + ControlMap |

### Bootcamp

Текст шага 1 обновить: «сначала четыре буквы О А Л В» на level 1 — без логики, copy-only.

## File changes

### New files

| Path | Purpose |
|------|---------|
| `src/lib/curriculum/curriculumOrder.ts` | `CURRICULUM_ORDER` константа |
| `src/lib/curriculum/getUnlockedLetters.ts` | Префикс по level |
| `src/lib/curriculum/getUnlockedLetters.test.ts` | level 1→16, count 33 |
| `src/lib/curriculum/assignHeadsToDirections.ts` | 4 головы → направления |
| `src/lib/curriculum/assignHeadsToDirections.test.ts` | INV-001, детерминизм |
| `src/lib/curriculum/buildInitialQueues.ts` | Генерация очередей |
| `src/lib/curriculum/buildInitialQueues.test.ts` | NFR-001…003, retry |
| `src/components/CurriculumBadge/CurriculumBadge.tsx` | UI список букв |
| `src/components/CurriculumBadge/CurriculumBadge.module.css` | Чипы |
| `src/components/CurriculumBadge/CurriculumBadge.stories.tsx` | Letters_OALV, Letters_10, Letters_Full |
| `src/components/CurriculumQueuesPanel/CurriculumQueuesPanel.tsx` | Dev panel |
| `src/components/CurriculumQueuesPanel/CurriculumQueuesPanel.stories.tsx` | Level1, Level5, Level10 |

### Modified files

| Path | Change |
|------|--------|
| `src/lib/game/createLevelContext.ts` | `buildInitialQueues` |
| `src/lib/game/applyKeyPressOutcome.ts` | `getRefillPool(level)`, allowedLetters |
| `src/lib/game/resolveKeyPress.ts` | `allowedLetters` param |
| `src/lib/game/resolveKeyPress.test.ts` | Тест locked letter → wrong |
| `src/components/GameScreen/GameScreenView.tsx` | `CurriculumBadge` в header |
| `src/components/GameScreen/GameScreen.stories.tsx` | CurriculumLevel1, CurriculumLevel5 |
| `src/components/KeyboardMap/KeyboardMap.tsx` | `unlockedLetters` prop |
| `src/components/KeyboardMap/KeyboardMap.stories.tsx` | CurriculumLevel1 |
| `src/context/GameContext.tsx` | `unlockedLetters` в value |
| `src/types.ts` | `unlockedLetters` в `GameContextValue` |
| `docs/sdd/architecture.md` | curriculum module |
| `docs/sdd/glossary.md` | уже обновлён |

### Unchanged (fixtures)

| Path | Note |
|------|------|
| `src/lib/maze/fixtures/coreLoopQueues.ts` | Тесты 001, machine tests с override |
| `src/machines/gameMachine.test.ts` | `withFixtureMaze()` без изменений |

## State machine

Без новых states/events. Меняется **содержимое** `queues` и refill source:

```
createLevelContext(level) → buildInitialQueues(level, seed)
KEY_PRESSED → applyShiftWithRefill(..., getRefillPool(level))
```

## Storybook mapping

| Spec story | File | Args |
|------------|------|------|
| `Letters_OALV` | `CurriculumBadge.stories.tsx` | `letters: getUnlockedLetters(1)` |
| `Letters_10` | idem | level 4 → 10 букв |
| `Letters_Full` | idem | level 16 |
| `Level1/5/10` | `CurriculumQueuesPanel.stories.tsx` | seed фиксированный |
| `CurriculumLevel1` | `GameScreen.stories.tsx` | queues from buildInitialQueues |
| `CurriculumLevel1` | `KeyboardMap.stories.tsx` | unlockedLetters ОАЛВ |

## ADR triggers

| Решение | ADR |
|---------|-----|
| CURRICULUM_ORDER + level binding + pool-only refill | **0007** (accepted) |
| Новые npm-пакеты | Нет |

## Validation commands

```bash
npm run typecheck
npm run lint
npm run test
npm run build
npm run storybook
```

## Risks

| Risk | Mitigation |
|------|------------|
| `buildInitialQueues` fail на малых пулах | level 1: только 4 буквы — хвосты = повтор головы; тесты |
| Refill dead-end | `pickNextLetter` throw → покрыть тестом level 1 long session |
| Machine tests ломаются | Оставить `withFixtureMaze` + `INITIAL_QUEUES` |
| Level 16 odd +1 | `getUnlockedLetterCount` cap 33, тест level 15 vs 16 |

## Implementation order (для sdd-tasks)

1. `curriculumOrder` + `getUnlockedLetters` + tests
2. `assignHeadsToDirections` + `buildInitialQueues` + tests
3. `createLevelContext` + `applyKeyPressOutcome` + `resolveKeyPress`
4. `CurriculumBadge` + GameScreen integration
5. `KeyboardMap.unlockedLetters`
6. `CurriculumQueuesPanel` + stories
7. Verify + architecture sync

## Handoff

Approved plan → **sdd-tasks** → implement
