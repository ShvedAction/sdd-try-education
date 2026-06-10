# Tasks: Core loop — очереди, движение, жизни, стена

**Spec:** [spec.md](./spec.md)  
**Plan:** [plan.md](./plan.md)  
**Дата:** 2026-06-09  
**Статус:** completed

## Phase 1: Fixture & types

> Goal: константы лабиринта, очередей, начальный context

- [x] T001 [Implementer] `coreLoopMaze.ts` + `coreLoopQueues.ts` — grid 7×7, INITIAL_QUEUES, REFILL_SEQUENCES, LETTER_POOL
- [x] T002 [Implementer] `types.ts` — RefillCursors; `createInitialContext.ts`
- [x] T003 [P] [Implementer] `getQueueHeads.ts`

## Phase 2: Queue layer + resolveKeyPress

> Goal: pure functions с unit-тестами

- [x] T004 [Implementer] `crossQueueRule.ts` + `crossQueueRule.test.ts`
- [x] T005 [Implementer] `pickNextLetter.ts` + `pickNextLetter.test.ts`
- [x] T006 [Implementer] `shiftQueueWithRefill.ts` + `shiftQueueWithRefill.test.ts`
- [x] T007 [Implementer] `resolveKeyPress.ts` + `resolveKeyPress.test.ts`

## Phase 3: Machine & context

> Goal: полный gameMachine, keyboard guards

- [x] T008 [Implementer] `gameMachine.ts` — context, transitions, bump/block timers
- [x] T009 [Implementer] `gameMachine.test.ts` — fake timers
- [x] T010 [Implementer] `GameContext.tsx` — position, bump, grid; `e.repeat`; playing-only keys

## Phase 4: UI & Storybook

> Goal: MazeView grid, stories по spec

- [x] T011 [Implementer] `MazeView.tsx` — рендер grid, позиция, финиш
- [x] T012 [P] [Implementer] Storybook: MazeView — Playing, BumpUp, BumpRight, BumpDown, BumpLeft
- [x] T013 [P] [Implementer] Storybook: ControlMap — Default, InputBlocked
- [x] T014 [P] [Implementer] Storybook: LivesIndicator — Lives3, Lives2, Lives1, Lives0
- [x] T015 [Implementer] `GameScreenView` + GameScreen stories — Idle, Playing, InputBlocked, LostEncouragement
- [x] T016 [Implementer] `GameScreen.tsx` — wire MazeView props

## Phase 5: Verification

- [x] T017 [Verifier] `npm run typecheck && npm run lint && npm run test && npm run build`
- [x] T018 [Verifier] Stories соответствуют spec; `architecture.md` sync

## Legend

- `[P]` — параллельно с соседней `[P]` задачей
- Roles: Architect | Implementer | Verifier

## Dependencies

```
T001 → T002 → T004 → T005 → T006 → T007 → T008 → T009 → T010
T003 [P] T004
T008 → T011 → T016
T011 → T012
T010 → T015
T016 → T017 → T018
```
