# Tasks: 001-playtest-ux-feedback

**Proposal:** [proposal.md](./proposal.md)  
**Статус:** completed

## Phase 1: ADR + стили

- [x] T001 [Architect] `docs/adr/0005-styling-approach.md`
- [x] T002 [Implementer] CSS modules: ControlMap, MazeView, DirectionHints

## Phase 2: ControlMap

- [x] T003 [Implementer] Порядок очереди `up` + `getQueueDisplayOrder`
- [x] T004 [Implementer] Выделение головной ячейки + `HeadHighlighted`
- [x] T005 [Implementer] `getQueueDisplayOrder.test.ts`

## Phase 3: DirectionHints + MazeView

- [x] T006 [Implementer] `DirectionHints` overlay
- [x] T007 [Implementer] `MazeView` — overlay layer, z-index
- [x] T008 [Implementer] Stories: `HintsVisible`, Bump*

## Phase 4: Feedback

- [x] T009 [Implementer] `formatKeyFeedback`
- [x] T010 [Implementer] Machine messages
- [x] T011 [Implementer] `MoveFeedback`, `BumpFeedback` stories

## Phase 5: Archive

- [x] T012 [Verifier] test 31/31, build
- [x] T013 [Verifier] spec-delta → spec.md, ux-principles
