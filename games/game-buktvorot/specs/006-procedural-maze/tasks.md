# Tasks: 006-procedural-maze

**Plan:** [plan.md](./plan.md)  
**Статус:** completed

## Phase 1: Maze lib

- [x] T001 `prng.ts`, `hasPath.ts` (+ shortestPathLength), tests
- [x] T002 `getMinPathLength.ts`, `deriveLevelSeed.ts`, tests
- [x] T003 `generateMaze.ts` backtracker + min path validation + 100-seed test

## Phase 2: Game integration

- [x] T004 `createLevelContext` + machine `sessionSeed` / `retrySalt`
- [x] T005 `GameContext` seed input, `grid` in context value
- [x] T006 `GameScreenView` grid prop; machine tests update

## Phase 3: Storybook

- [x] T007 `MazeView.GeneratedMaze`, `GameScreen.ProceduralPlaying`
- [x] T008 **`MazeGeneratorPlayground`** — изолированный story: seed, size, minPathLength, level → preview + stats (path length)
- [x] T009 ADR-0003 + architecture sync

## Phase 4: Verify

- [x] T010 typecheck, test, lint, build
