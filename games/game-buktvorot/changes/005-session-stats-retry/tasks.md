# Tasks: change 005 — документы (pre-implement)

**Статус:** implemented (2026-06-12)

## Phase 0: Approval

- [x] Brain dump `005-session-stats-retry.md`
- [x] User: retry same level + maze in memory
- [x] User: вариант жизней **A**
- [x] Proposal **approved** (2026-06-12)

## Phase 1: Specify

- [x] `sdd-specify` → `specs/008-session-stats/spec.md` **approved**
- [x] `sdd-plan` → `plan.md`, `data-model.md`
- [x] `sdd-tasks` → `tasks.md` (T001–T019)

## Phase 2: Implement

- [x] `createRetryContext`, `startPosition`, `shortestPath` в context
- [x] Fix `gameMachine` RETRY
- [x] `LevelSessionStats` + hooks в `applyKeyPressOutcome`
- [x] `TypedTrail`, `LevelStatsPanel`
- [x] Lives streak restore, maxLives = 5
- [x] Tests + stories

## Phase 3: Archive

- [x] PRD US-008, FR-014…017
- [x] spec 002 delta merged (via spec 008)
- [x] proposal → implemented
