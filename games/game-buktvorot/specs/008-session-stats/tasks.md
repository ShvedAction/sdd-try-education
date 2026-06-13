# Tasks: 008-session-stats

**Spec:** [spec.md](./spec.md)  
**Plan:** [plan.md](./plan.md)  
**Data model:** [data-model.md](./data-model.md)  
**Change:** [005-session-stats-retry](../../changes/005-session-stats-retry/)  
**Дата:** 2026-06-12  
**Статус:** implemented (2026-06-12)

## Phase 1: Config + stats lib

- [x] T001 `livesConfig.ts` — `MAX_LIVES`, `STREAK_FOR_LIFE`, `applyStreakLifeBonus`
- [x] T002 `levelSessionStats.ts` — types, `emptyLevelSessionStats`, `accuracy`, `excessSteps`
- [x] T003 `recordKeyPress.ts` — append log, update counters/streak
- [x] T004 [P] unit tests for T001–T003

## Phase 2: Context + machine

- [x] T005 `createLevelContext` — `startPosition`, `shortestPath`, `stats` empty
- [x] T006 `createRetryContext.ts` — same maze, reset attempt
- [x] T007 `applyKeyPressOutcome` — integrate stats + streak life bonus
- [x] T008 `gameMachine` — RETRY uses `createRetryContext`; fix level 1 bug
- [x] T009 `createInitialContext` — default stats fields for idle
- [x] T010 `gameMachine.test.ts` — RETRY level 2 same grid; streak +1 life

## Phase 3: UI

- [x] T011 `TypedTrail` + CSS + stories (Empty, MixedCorrectWrong)
- [x] T012 `LevelStatsPanel` + CSS + stories (PerfectRun, WithErrors)
- [x] T013 `LivesIndicator` — `maxLives` from config
- [x] T014 `GameScreenView` — TypedTrail when playing; stats on won
- [x] T015 `LevelCompletePanel` — embed LevelStatsPanel
- [x] T016 `GameScreen.stories` — LevelCompleteWithStats

## Phase 4: Docs + verify

- [x] T017 PRD open questions 005 → resolved
- [x] T018 `npm run typecheck && test && build`
- [x] T019 Change 005 tasks → implemented

**Depends:** T001→T003 → T005→T007 → T008 → T011→T014
