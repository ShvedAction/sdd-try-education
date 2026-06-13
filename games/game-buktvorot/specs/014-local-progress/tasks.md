# Tasks: 014-local-progress

## Phase 1 — Storage lib

- [x] T001 `progressTypes.ts` — schema v1
- [x] T002 `progressStorage.ts` — load/save/clear/mergeUnlock
- [x] T003 `progressStorage.test.ts` — localStorage mock

## Phase 2 — Machine + Provider

- [x] T004 `createInitialContext` — `highestUnlockedLevel`
- [x] T005 `createLevelContext` — preserve `highestUnlockedLevel`
- [x] T006 `gameMachine` — START/NEXT/RESET, unlock on won
- [x] T007 `GameProvider` — load on mount, save on `won`
- [x] T008 `gameMachine.test.ts` — restore + reset tests

## Phase 3 — UI

- [x] T009 `GameScreenView` — «Сбросить прогресс» в header
- [x] T010 `GameScreen` — wire `sendResetProgress`

## Phase 4 — Docs

- [x] T011 `spec.md` — approved decisions
- [x] T012 ADR-0009 → accepted (sync after verify)

## Verify

- [x] `npm run typecheck && npm run test && npm run build`
