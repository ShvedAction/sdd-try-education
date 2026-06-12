# Tasks: change 004 — документы (pre-implement)

**Статус:** implemented (2026-06-09)

## Phase 0: Approval

- [x] Brain dump `004-cell-letters-idea.md`
- [x] Модель: **все floor-клетки**, ход **по одной** соседней букве
- [x] ADR-0008 **accepted**, proposal **approved**
- [x] Пробел в curriculum с L1; глиф **mini-spacebar** approved

## Phase 1: Specify

- [x] `sdd-specify` → `specs/013-cell-letters/spec.md` (approved)
- [x] `sdd-plan` → `plan.md`, `data-model.md` (approved)

## Phase 2: Tasks & implement

- [x] `sdd-tasks` → `specs/013-cell-letters/tasks.md` (T001–T051)
- [x] Implement по tasks.md (Phase 1…10)
- [x] `labelMazeCells`, `generateLevel`, `resolveCellKeyPress`
- [x] `MazeView` full grid letters; `KeyboardMap` neighbor highlight
- [x] Remove queue state from machine
- [x] Tests: INV-013, level 1 four-way, generateLevel retry

## Phase 3: Archive change 004

- [x] spec 001 → superseded by 013
- [x] spec 009 — pool only, no queues (runtime)
- [x] constitution, architecture, ux-principles
- [x] proposal → implemented
