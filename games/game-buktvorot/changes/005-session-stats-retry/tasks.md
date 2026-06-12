# Tasks: change 005 — документы (pre-implement)

**Статус:** approved — implement spec 008

## Phase 0: Approval

- [x] Brain dump `005-session-stats-retry.md`
- [x] User: retry same level + maze in memory
- [x] User: вариант жизней **A**
- [x] Proposal **approved** (2026-06-12)

## Phase 1: Specify

- [x] `sdd-specify` → `specs/008-session-stats/spec.md` **approved**
- [x] `sdd-plan` → `plan.md`, `data-model.md`
- [x] `sdd-tasks` → `tasks.md` (T001–T019)

## Phase 2: Implement (preview)

- [ ] `createRetryContext`, `startPosition`, `shortestPath` в context
- [ ] Fix `gameMachine` RETRY
- [ ] `LevelSessionStats` + hooks в `applyKeyPressOutcome`
- [ ] `TypedTrail`, `LevelStatsPanel`
- [ ] Lives streak restore, maxLives = 5
- [ ] Tests + stories

## Phase 3: Archive

- [ ] PRD US-008, FR-014…017
- [ ] spec 002 delta merged
- [ ] proposal → implemented
