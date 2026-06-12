# Tasks: 013-cell-letters

**Spec:** [spec.md](./spec.md)  
**Plan:** [plan.md](./plan.md)  
**Data model:** [data-model.md](./data-model.md)  
**ADR:** [0008-cell-letter-movement.md](../../docs/adr/0008-cell-letter-movement.md)  
**Change:** [004-cell-letters-pivot](../../changes/004-cell-letters-pivot/)  
**Дата:** 2026-06-11  
**Статус:** implemented (2026-06-09)

## Phase 1: Curriculum + пробел

> Goal: `CURRICULUM_ORDER` 34 символа; L1 = ОАЛВ + пробел.

- [x] T001 [Implementer] `curriculumOrder.ts` — `SPACE_CHAR`, пробел после `В`; 34 символа
- [x] T002 [Implementer] `getUnlockedLetters.ts` — `5 + (level-1)*2`, cap 34
- [x] T003 [Implementer] `getUnlockedLetters.test.ts` — L1=5, L2=7, L16=34; пробел ∈ L1

## Phase 2: Cells lib — primitives

> Goal: утилиты сетки и INV-013 checker.

- [x] T004 [Implementer] `src/lib/cells/cellKey.ts` — `toCellKey`, `fromCellKey`
- [x] T005 [Implementer] `getFloorCells.ts`, `getFloorNeighbors.ts`
- [x] T006 [Implementer] `hashLevelSeed.ts` + test (детерминизм domain/try)
- [x] T007 [Implementer] `assertLabelingInvariant.ts` + test (pass/fail cases)
- [x] T008 [P] [Implementer] `getNeighborLetters.ts` + test

**Depends:** T004 → T005 → T007

## Phase 3: Labeling + generateLevel

> Goal: joint maze + labels с retry.

- [x] T009 [Implementer] `labelMazeCells.ts` — greedy shuffle; throw `LabelingFailed`
- [x] T010 [Implementer] `labelMazeCells.test.ts` — детерминизм, INV-013, только unlocked, L1 100 seeds
- [x] T011 [Implementer] `src/lib/level/generateLevel.ts` — maze retry → label retry
- [x] T012 [Implementer] `generateLevel.test.ts` — NFR-013a/c; label→maze retry path

**Depends:** T001…T007 → T009 → T011

## Phase 4: Input resolution

> Goal: `resolveCellKeyPress`; Space на клавиатуре.

- [x] T013 [Implementer] `ycukenLayout.ts` — Space в layout; `mapKeyToChar('Space')` → `' '`
- [x] T014 [Implementer] `mapKeyToChar.test.ts` — Space; обновить тесты при необходимости
- [x] T015 [Implementer] `resolveCellKeyPress.ts` — move | wrong | ignore
- [x] T016 [Implementer] `resolveCellKeyPress.test.ts` — сосед, wrong, unlocked gate, space move

**Depends:** T004, T005 → T015; T013 → T014

## Phase 5: Machine integration

> Goal: context v2; убрать очереди и bump из runtime.

- [x] T017 [Architect] `coreLoopLabels.ts` fixture — 7×7 + INV-013 валидная разметка
- [x] T018 [Implementer] `createLevelContext.ts` — `generateLevel` вместо queues
- [x] T019 [Implementer] `applyKeyPressOutcome.ts` — `resolveCellKeyPress`; без shift/refill/bump
- [x] T020 [Implementer] `applyKeyPressOutcome.test.ts` — move, wrong, win
- [x] T021 [Implementer] `formatKeyFeedback.ts` — move без direction («шаг»)
- [x] T022 [Implementer] `gameMachine.ts` — `cellLabels`; убрать `queues`, `refillCursors`, `bumpDirection`
- [x] T023 [Implementer] `types.ts` + `GameContext.tsx` — `cellLabels`, `neighborLetters`; убрать queues/hints/bump
- [x] T024 [Verifier] `gameMachine.test.ts` — переписать на `coreLoopLabels`; move/wrong/win/space smoke

**Depends:** T011, T015 → T018 → T019 → T022 → T024

## Phase 6: SpaceGlyph + MazeView

> Goal: буквы на всех floor-клетках; mini-spacebar для пробела.

- [x] T025 [Implementer] `SpaceGlyph` + CSS + `SpaceGlyph.stories.tsx` — Default, Highlighted
- [x] T026 [Implementer] `MazeView` — prop `cellLabels`; буква / SpaceGlyph; убрать hints/bump UI
- [x] T027 [Implementer] `MazeView.module.css` — размер букв ≥24px clamp
- [x] T028 [Implementer] `MazeView.stories.tsx` — CellLettersLevel1, CellLettersWithSpace, CellLettersLevel5

**Depends:** T025 → T026 → T028; T011 для story data

## Phase 7: KeyboardMap + GameScreen

> Goal: подсветка соседей; убрать ControlMap из игры.

- [x] T029 [Implementer] `KeyboardMap` — `highlightChars`, `highlightSpace`; убрать queue heads API
- [x] T030 [Implementer] `KeyboardMap.stories.tsx` — NeighborLetters, NeighborWithSpace, WrongKeyFlash, InputBlocked
- [x] T031 [Implementer] `GameScreenView` — `cellLabels`; убрать ControlMap, DirectionHints, CurriculumQueuesPanel
- [x] T032 [Implementer] `GameScreen.stories.tsx` — CellLettersPlaying, CellLettersLevel1
- [x] T033 [P] [Implementer] `CurriculumBadge` — отображение пробела; story `Letters_OALV_Space`
- [x] T034 [P] [Implementer] `ControlMap.stories.tsx` — tag Deprecated (файл остаётся)

**Depends:** T023, T026 → T029 → T031

## Phase 8: Bootcamp + LabelingPlayground

> Goal: dev/playground и обучение пробелу.

- [x] T035 [Implementer] `BootcampOverlay` — шаг SpaceStep (L1, skippable)
- [x] T036 [Implementer] `BootcampOverlay.stories.tsx` — SpaceStep
- [x] T037 [Implementer] `LabelingPlayground` — seed, level, generate, INV-013 status
- [x] T038 [Implementer] `LabelingPlayground.stories.tsx` — Playground

**Depends:** T011 → T037; T025 → T035

## Phase 9: Cleanup + docs

> Goal: deprecated path не в runtime; docs sync.

- [x] T039 [Implementer] Убрать runtime imports `buildInitialQueues`, `DirectionHints` из game path
- [x] T040 [P] [Implementer] `resolveKeyPress.ts` — удалить или `@deprecated` + redirect tests
- [x] T041 [P] [Implementer] `docs/sdd/architecture.md` — modules v2 (implemented)
- [x] T042 [P] [Implementer] `docs/sdd/constitution.md` — feedback: cell letters, no bump
- [x] T043 [P] [Implementer] `docs/sdd/ux-principles.md` — SpaceGlyph, neighbor highlight

**Depends:** T024 → T039

## Phase 10: Verification & archive

> Goal: DoD green; change 004 ready to archive.

- [x] T044 [Verifier] `npm run typecheck` green
- [x] T045 [Verifier] `npm run lint` green
- [x] T046 [Verifier] `npm run test` green (≥80% lib coverage `[ASSUMED]`)
- [x] T047 [Verifier] `npm run build` green
- [x] T048 [Verifier] Storybook — все stories из spec § Storybook рендерятся
- [x] T049 [Verifier] Constitution: logic в lib+machine; keyboard-first; child UX
- [x] T050 [Verifier] Manual smoke: L1 move по букве + пробел; wrong key; win; NEXT_LEVEL
- [x] T051 [Maintainer] Archive change 004: proposal → implemented; spec 001 superseded note

**Depends:** T001…T043 → T044…T050

## Legend

- `[P]` — параллельно с соседней `[P]` в той же фазе
- Roles: Architect | Implementer | Verifier | Maintainer

## Dependencies (summary)

```
T001 → T002 → T003
T004 → T005 → T007 → T009 → T011
T006 [P] T005
T011 + T015 → T018 → T019 → T022 → T024
T025 → T026 → T028, T029 → T031
T011 → T037
T024 → T039 → T044…T050
```

## REQ traceability (spot check)

| REQ | Tasks |
|-----|-------|
| REQ-013a…g | T009–T012 |
| REQ-013h…m | T015–T016, T019, T024 |
| REQ-013n…r | T001–T003 |
| REQ-013s…x | T025–T036, T033 |
| INV-013 | T007, T010, T037 |
| REQ-UI-013 | T037–T038 |

## Handoff

Выполнять по фазам. После T050 → T051 archive → **sdd-maintain** при drift.
