# Plan: 015-word-paths — locale bundle (RU) + embedSegmentsOnPath

**Spec:** [spec.md](./spec.md)  
**Data model:** [data-model.md](./data-model.md)  
**Change:** [changes/008-word-paths](../../changes/008-word-paths/)  
**Brain dump:** [008-word-paths-and-locale](../../docs/brain-dumps/008-word-paths-and-locale.md)  
**Дата:** 2026-06-13  
**Статус:** implemented — 2026-06-13

## Approach

Два последовательных PR-размера этапа в одном change:

1. **Phase 1 — Locale refactor (RU only):** перенос данных и API в `src/lib/locale/`; `curriculum/*` становится тонким re-export; **ноль** изменений генерации и UI.
2. **Phase 2 — Path embedding:** BFS reconstruct → pick segments из RU lexicon → fixed labels на shortest path → `labelMazeCells` с `fixedLabels`; retry loop как сейчас.

Геймплей, machine, overlay, штрафы — **не трогаем**. UI hints — отдельная фаза 3 (out of scope).

## Constitution check

| Principle | OK |
|-----------|-----|
| Logic in lib | locale, vocabulary, embed — pure functions + tests |
| Machine thin | без новых states/events |
| INV-013 | fixed path + greedy off-path |
| Standalone | `GameProps.locale` default `ru` |
| Child UX | без новых экранов в этом change |
| i18n-ready | bundle interface; EN — данные позже |

## Phase map

```
Phase 1: LocaleBundle RU
  types → ru/curriculum, ru/lexicon (data only), getLocaleBundle
  getUnlockedLetters(level, locale?) → bundle
  re-export curriculum/* ; GameProps.locale
  tests: parity with existing getUnlockedLetters

Phase 2: embedSegmentsOnPath
  shortestPathCells in hasPath.ts
  pickPathLetterPlan + filterByPool + path validation
  embedSegmentsOnPath → FixedPathLabels
  labelMazeCells(..., fixedLabels?)
  generateLevel(level, seed, salt, locale?) wires pipeline
  tests: L1 path spells ВОЛ/ЛОВ/ОВАЛ; INV-013; fallback

Docs: ADR-0010, architecture.md, spec → approved
```

## Key decisions

| Решение | Выбор | Rationale |
|---------|--------|-----------|
| Embed strategy | **A:** fixed letters on shortest path cells | dump 008; не перестраиваем maze |
| С какого уровня | **L1** | морфемы из доступного пула |
| Segment placement | **С начала пути**; остаток path — filler из пула | проще; длина path >> сегмент |
| Filler на path | буквы из pool, random, valid vs neighbors | не обязаны быть словами |
| Между сегментами | пробел на path-клетке если tier switch `[ASSUMED]` | визуальная пауза в typed trail |
| Нет valid plan | skip fixed; чистый `labelMazeCells` | не ломать генерацию |
| Locale v1 | только `'ru'` | EN — отдельный change |
| Progress keys | документировать `:ru`; миграция при EN | не блокер phase 1–2 |
| ADR | **ADR-0010** locale + path lexicon | bundle contract |

## Algorithm — Phase 2 (detail)

### 1. `shortestPathCells`

Расширить `hasPath.ts`: BFS с `parent` map → reconstruct от finish к start → reverse.

```typescript
// length = shortestPath + 1
[{x:1,y:1}, {x:2,y:1}, …, finish]
```

### 2. `pickPathLetterPlan`

```
input: pathCells[], level, bundle, rng
unlocked = getUnlockedLetters(level, bundle.id)
candidates = bundle.lexicon.filter(e => e.minLevel <= level && poolCompatible(e.text, unlocked))
tier order: try fit morpheme → word (phrase when path long enough, L12+)

pick 1..N segments (v1: 1 segment L1-3, up to 2-3 on long paths)
concat with optional space between segments
validate: adjacent letters in concat ≠ (INV-016)
validate: len(plan) <= pathCells.length
pad remainder: filler letters (each ≠ previous on path)

output: PathLetterPlan { letters, segments }
```

**L1 example:** path length 14 → `ВОЛ` (3) + space + `ЛОВ` (3) + filler 8 cells.

### 3. `embedSegmentsOnPath`

```typescript
function embedSegmentsOnPath(
  pathCells: Position[],
  plan: PathLetterPlan,
): ReadonlyMap<string, string> {
  // toCellKey(pathCells[i]) → plan.letters[i]
}
```

### 4. `labelMazeCells` + fixed

В `labelMazeCellsOnce`:

1. `labels = new Map(fixedLabels)` — копия
2. Порядок обхода floor cells без fixed (shuffle)
3. Greedy как сейчас; blocked учитывает уже поставленные fixed соседи
4. `assertLabelingInvariant` на весь grid

Retry: outer loop в `generateLevel` — новый `pickPathLetterPlan` seed или новый `labelSeed`.

### 5. `generateLevel` pipeline

```typescript
export function generateLevel(
  level: number,
  sessionSeed: number,
  retrySalt = 0,
  locale: LocaleId = 'ru',
): GeneratedLevel {
  const bundle = getLocaleBundle(locale);
  const unlocked = getUnlockedLetters(level, locale);
  // … maze loop unchanged …
  const pathCells = shortestPathCells(maze.grid, maze.start, maze.finish)!;
  const planRng = createSeededRandom(hashLevelSeed(levelSeed, 'path-plan', tryL));
  const plan = pickPathLetterPlan(pathCells, level, bundle, planRng);
  const fixed = plan ? embedSegmentsOnPath(pathCells, plan) : undefined;

  for tryL …
    labelMazeCells(grid, unlocked, labelSeed, fixed)
```

Возврат: `{ ...maze, cellLabels, pathLetterPlan: plan ?? undefined }`.

## Files (expected)

### Phase 1

| Action | Path |
|--------|------|
| NEW | `docs/adr/0010-locale-and-path-lexicon.md` |
| NEW | `src/lib/locale/types.ts` |
| NEW | `src/lib/locale/bundle.ts` — `getLocaleBundle`, `DEFAULT_LOCALE` |
| NEW | `src/lib/locale/ru/curriculum.ts` — move `CURRICULUM_ORDER` |
| NEW | `src/lib/locale/ru/lexicon.ts` — starter entries (data) |
| NEW | `src/lib/locale/ru/index.ts` — assemble RU bundle |
| MOD | `src/lib/curriculum/curriculumOrder.ts` — re-export from locale/ru |
| MOD | `src/lib/curriculum/getUnlockedLetters.ts` — optional `locale` param |
| MOD | `src/types.ts` — `GameProps.locale?: LocaleId` |
| MOD | `src/lib/curriculum/getUnlockedLetters.test.ts` — parity + locale arg |
| NEW | `src/lib/locale/bundle.test.ts` |

### Phase 2

| Action | Path |
|--------|------|
| NEW | `src/lib/vocabulary/types.ts` |
| NEW | `src/lib/vocabulary/filterByPool.ts` |
| NEW | `src/lib/vocabulary/isPathLetterSequenceValid.ts` |
| NEW | `src/lib/vocabulary/pickPathLetterPlan.ts` |
| NEW | `src/lib/level/embedSegmentsOnPath.ts` |
| MOD | `src/lib/maze/hasPath.ts` — `shortestPathCells` |
| MOD | `src/lib/maze/hasPath.test.ts` |
| MOD | `src/lib/cells/labelMazeCells.ts` — `fixedLabels?` |
| MOD | `src/lib/cells/labelMazeCells.test.ts` — fixed path cases |
| MOD | `src/lib/level/generateLevel.ts` — wire pipeline |
| MOD | `src/lib/level/generateLevel.test.ts` — assert path segments |
| MOD | `docs/sdd/architecture.md` |

### Not in this plan

| Item | When |
|------|------|
| `TypingSpeedIndicator` / hints | phase 3 |
| `en/` bundle | change 016 |
| `progressStorage` per-locale | with EN |
| `pathLetterPlan` in machine context | when hints ship |

## Flow diagram

```mermaid
flowchart TD
  GL[generateLevel]
  GM[generateMaze]
  SPC[shortestPathCells]
  PPK[pickPathLetterPlan]
  EMB[embedSegmentsOnPath]
  LMC[labelMazeCells + fixed]
  INV[assertLabelingInvariant]

  GL --> GM
  GM --> SPC
  SPC --> PPK
  PPK -->|plan| EMB
  PPK -->|null| LMC
  EMB --> LMC
  LMC --> INV
  INV -->|fail| LMC
  INV -->|ok| OUT[GeneratedLevel]
```

## Risks

| Risk | Mitigation |
|------|------------|
| INV-013 + fixed path conflict | validate INV-016 before embed; retry plan/label |
| Segment не влезает в path | короткие morphemes L1; pad filler |
| Детерминизм RETRY | plan from `levelSeed`, not runtime; RETRY same maze → same path letters |
| Phase 1 churn imports | keep `curriculum/*` re-exports 1 release |
| Same letter on path neighbors in segment | reject segment «ООО»; ВОЛ OK |
| Performance | path length ≤ grid size; lexicon < 100 entries |

## Testing strategy

### Phase 1

- `getUnlockedLetters(n) === getUnlockedLetters(n, 'ru')`
- `getLocaleBundle('ru').curriculumOrder` deep equal legacy

### Phase 2

- `shortestPathCells` on `CORE_LOOP_MAZE` — known length
- `pickPathLetterPlan` L1 → segment ∈ {ВОЛ, ЛОВ, ВАЛ, ОВАЛ, …}
- `embed` + `labelMazeCells` fixture grid → INV-013
- `generateLevel(1, seed)` — read path cells from labels, assert prefix matches plan
- Regression: all existing `gameMachine` / `labelMazeCells` tests green

## Storybook

| Story | Phase | Purpose |
|-------|-------|---------|
| — | 1 | нет UI change |
| `LabelingPlayground/WithPathWord` | 2 | optional: show path plan overlay |
| `generateLevel` seed fixture | 2 | doc/debug |

## Verification

```bash
npm run typecheck && npm run test && npm run build
```

Manual phase 2:

1. L1 Старт → пройти shortest path, `TypedTrail` должен начинаться с сегмента (ВОЛ / ОВАЛ…)
2. RETRY после lost — те же буквы на тех же клетках пути
3. «Сбросить прогресс» — без регрессий

## Handoff

Plan approved → `sdd-tasks` → implement **phase 1**, verify → **phase 2**, verify.

Рекомендуемый порядок PR:

1. Phase 1 only (locale RU refactor) — малый diff, easy review
2. Phase 2 (embed) — зависит от 1

## Out of scope (plan)

- UI word hints (dump 008 phase 3)
- EN locale + storage migration
- Изменение `wordPathPolicy` runtime config file — константы в `pickPathLetterPlan.ts` достаточно для v1; вынести в config при tune
