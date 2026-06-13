# Tasks: 010-viewport-camera

**Spec:** [spec.md](./spec.md)  
**Plan:** [plan.md](./plan.md)  
**Change:** [006-viewport-camera](../../changes/006-viewport-camera/)  
**Дата:** 2026-06-12  
**Статус:** implemented

## Phase 1: Config + maze size

- [x] T001 `mazeLevelConfig.ts`
- [x] T002 `getMazeGridSize.ts` + test
- [x] T003 `generateLevel` uses `getMazeGridSize(level)`

## Phase 2: Camera + indicator pure

- [x] T004 `computeCameraOffset.ts`
- [x] T005 `computeFinishIndicator.ts` + tests

## Phase 3: UI

- [x] T006 `MazeViewport` + CSS + ResizeObserver
- [x] T007 `FinishEdgeIndicator` + stories
- [x] T008 `MazeView` — fixed cell px, decoupled letters
- [x] T009 `GameScreenView` → `MazeViewport`
- [x] T010 Stories: MazeViewport, MazeView updated

## Phase 4: Verify + docs

- [x] T011 `npm run typecheck && test && build`
- [x] T012 architecture.md, PRD backlog, spec/changes → implemented
