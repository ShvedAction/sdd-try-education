# Tasks: changes/003-curriculum-queue-coverage

**Статус:** P0 completed; P1 pending

## Phase 1: Letter coverage

- [x] T001 `queueLetterCoverage.ts`
- [x] T002 `pickCurriculumLetter.ts`
- [x] T003 `buildInitialQueues` + `assertCurriculumCoverage`
- [x] T004 Tests level 2 Ы/Д; levels 1…16

## Phase 2: Refill

- [x] T005 `applyCurriculumShiftWithRefill`
- [ ] T006 Test: 20 shifts level 2 — новые буквы в очередях после ходов

## Phase 3: Direction practice (optional — по approval)

- [ ] T007a [A] `pathDirectionCoverage(path)` + gate в `generateMaze` для level ≤ 3
- [ ] T007b [B] — skip
- [ ] T007c [C] Bootcamp step «нажми 4 буквы»
- [ ] T007d [D] T007a + `directionsUsed` в context + hint после уровня

## Phase 4: Stories & archive

- [ ] T008 `CurriculumQueuesPanel` story Level2
- [ ] T009 Verifier: test + build; merge spec-delta → spec 009
