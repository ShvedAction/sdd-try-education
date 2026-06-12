# Tasks: 009-typing-curriculum

**Spec:** [spec.md](./spec.md)  
**Plan:** [plan.md](./plan.md)  
**ADR:** [0007-typing-curriculum.md](../../docs/adr/0007-typing-curriculum.md)  
**Дата:** 2026-06-11  
**Статус:** completed

## Phase 1: Curriculum constants

- [x] T001 [Architect] `src/lib/curriculum/curriculumOrder.ts`
- [x] T002 [Implementer] `getUnlockedLetters.ts`
- [x] T003 [Implementer] `getUnlockedLetters.test.ts`

## Phase 2: Queue generation

- [x] T004 [Implementer] `assignHeadsToDirections.ts`
- [x] T005 [Implementer] `assignHeadsToDirections.test.ts`
- [x] T006 [Implementer] `buildInitialQueues.ts`
- [x] T007 [Implementer] `buildInitialQueues.test.ts`
- [x] T008 [P] [Implementer] `src/lib/curriculum/index.ts`

## Phase 3: Game integration

- [x] T009 [Implementer] `createLevelContext.ts`
- [x] T010 [Implementer] `resolveKeyPress.ts` — `allowedLetters`
- [x] T011 [Implementer] `resolveKeyPress.test.ts`
- [x] T012 [Implementer] `applyKeyPressOutcome.ts` — curriculum pool refill
- [x] T013 [Verifier] `gameMachine.test.ts` — level 1 ОАЛВ smoke; fixture level 4

## Phase 4: CurriculumBadge UI

- [x] T014 [Implementer] `CurriculumBadge` + CSS
- [x] T015 [Implementer] `CurriculumBadge.stories.tsx`
- [x] T016 [Implementer] `types.ts` + `GameContext.tsx` — `unlockedLetters`
- [x] T017 [Implementer] `GameScreenView.tsx` — badge в header

## Phase 5: KeyboardMap + stories

- [x] T018 [Implementer] `KeyboardMap.unlockedLetters`
- [x] T019 [Implementer] `KeyboardMap.stories.tsx` — CurriculumLevel1
- [x] T020 [Implementer] GameScreenView → KeyboardMap
- [x] T021 [Implementer] `GameScreen.stories.tsx` — CurriculumLevel1/5

## Phase 6: Dev panel + copy

- [x] T022 [Implementer] `CurriculumQueuesPanel`
- [x] T023 [Implementer] `CurriculumQueuesPanel.stories.tsx`
- [x] T024 [P] [UX] `BootcampOverlay` — О А Л В copy

## Phase 7: Verification & docs

- [x] T025 [Verifier] typecheck, test (73), lint, build
- [x] T026 [Verifier] Storybook states added
- [x] T027 [Verifier] Constitution: fixture preserved; logic in lib
- [x] T028 [Verifier] ADR-0007 реализовано; tasks completed
