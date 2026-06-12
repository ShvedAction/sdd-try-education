# Tasks: 008-session-stats

**Spec:** [spec.md](./spec.md)  
**Plan:** [plan.md](./plan.md)  
**Data model:** [data-model.md](./data-model.md)  
**Change:** [005-session-stats-retry](../../changes/005-session-stats-retry/)  
**Дата:** 2026-06-12  
**Статус:** pending

## Phase 1: Config + stats lib

- [ ] T001 `livesConfig.ts` — `MAX_LIVES`, `STREAK_FOR_LIFE`, `applyStreakLifeBonus`
- [ ] T002 `levelSessionStats.ts` — types, `emptyLevelSessionStats`, `accuracy`, `excessSteps`
- [ ] T003 `recordKeyPress.ts` — append log, update counters/streak
- [ ] T004 [P] unit tests for T001–T003

## Phase 2: Context + machine

- [ ] T005 `createLevelContext` — `startPosition`, `shortestPath`, `stats` empty
- [ ] T006 `createRetryContext.ts` — same maze, reset attempt
- [ ] T007 `applyKeyPressOutcome` — integrate stats + streak life bonus
- [ ] T008 `gameMachine` — RETRY uses `createRetryContext`; fix level 1 bug
- [ ] T009 `createInitialContext` — default stats fields for idle
- [ ] T010 `gameMachine.test.ts` — RETRY level 2 same grid; streak +1 life

## Phase 3: UI

- [ ] T011 `TypedTrail` + CSS + stories (Empty, MixedCorrectWrong)
- [ ] T012 `LevelStatsPanel` + CSS + stories (PerfectRun, WithErrors)
- [ ] T013 `LivesIndicator` — `maxLives` from config
- [ ] T014 `GameScreenView` — TypedTrail when playing; stats on won
- [ ] T015 `LevelCompletePanel` — embed LevelStatsPanel
- [ ] T016 `GameScreen.stories` — LevelCompleteWithStats

## Phase 4: Docs + verify

- [ ] T017 PRD open questions 005 → resolved
- [ ] T018 `npm run typecheck && test && build`
- [ ] T019 Change 005 tasks → implemented

**Depends:** T001→T003 → T005→T007 → T008 → T011→T014
