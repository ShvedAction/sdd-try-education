# Tasks: changes/002-playtest-few-levels

**Change:** [proposal.md](./proposal.md)  
**Spec delta:** [spec-delta.md](./spec-delta.md) — merged → `specs/001-core-loop/spec.md` (REQ-UI-005…008)  
**Дата:** 2026-06-11  
**Статус:** completed

## Phase 1: Foundation — раскладка и токены

- [x] T001 [Architect] `src/lib/keyboard/ycukenLayout.ts`
- [x] T002 [Architect] `src/lib/styles/directionTokens.ts` + CSS vars
- [x] T003 [P] [Implementer] `ycukenLayout.test.ts`

## Phase 2: KeyboardMap

- [x] T004 [Implementer] `KeyboardMap` + module CSS
- [x] T005 [Implementer] Props: hints, inputBlocked, wrongKeyChar, highlightChars
- [x] T006 [Implementer] Stories: Default, HeadsHighlighted, WrongKeyFlash, InputBlocked
- [x] T007 [Implementer] `directionTokens.test.ts`

## Phase 3: Layout & старт

- [x] T008 [Implementer] `GameScreenView` two-column + module CSS
- [x] T009 [Implementer] Старт / Retry в header
- [x] T010 [Implementer] `LevelStartOverlay`
- [x] T011 [Implementer] Stories: TwoColumnPlaying, LevelStartOverlay, NarrowViewport

## Phase 4: Machine — старт по букве + wrong key

- [x] T012 [Architect] `idle` + `KEY_PRESSED`; `applyKeyPressOutcome`
- [x] T013 [Implementer] `lastPressedChar` в context
- [x] T014 [Implementer] `GameContext` keydown в idle + playing
- [x] T015 [Implementer] Tests: idle head / non-head start

## Phase 5: Bootcamp

- [x] T016 [Implementer] `BootcampOverlay` 3 steps
- [x] T017 [Implementer] `showBootcamp` в GameProvider (level 1, once per session)
- [x] T018 [Implementer] `BootcampOverlay.stories.tsx`

## Phase 6: Integration & docs

- [x] T019 [Implementer] ControlMap + KeyboardMap в правой колонке
- [x] T020 [Implementer] wrongKeyChar при inputBlocked
- [x] T021 [UX] `ux-principles.md` updated
- [x] T022 [Implementer] GameScreen stories + lastPressedChar

## Phase 7: Verification & archive

- [x] T023 [Verifier] typecheck, test (59), lint, build
- [x] T024 [Verifier] Storybook states added
- [x] T025 [Verifier] Constitution: start-by-key в machine
- [x] T026 [Verifier] spec-delta → `specs/001-core-loop/spec.md`; proposal implemented
