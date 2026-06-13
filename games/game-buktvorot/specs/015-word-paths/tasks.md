# Tasks: 015-word-paths

**Spec:** [spec.md](./spec.md) | **Plan:** [plan.md](./plan.md)

## Phase 1 — Locale bundle (RU)

- [x] T001 `src/lib/locale/types.ts` — `LocaleId`, `LocaleBundle`
- [x] T002 `src/lib/locale/ru/curriculum.ts` — move `CURRICULUM_ORDER`
- [x] T003 `src/lib/locale/ru/lexicon.ts` — starter lexicon
- [x] T004 `src/lib/locale/ru/index.ts` + `bundle.ts` — `getLocaleBundle`
- [x] T005 `curriculum/curriculumOrder.ts` — re-export from locale
- [x] T006 `getUnlockedLetters(level, locale?)` + tests parity
- [x] T007 `GameProps.locale` in `types.ts`
- [x] T008 `bundle.test.ts`

## Phase 2 — embedSegmentsOnPath

- [x] T009 `shortestPathCells` in `hasPath.ts` + tests
- [x] T010 `vocabulary/` — types, filterByPool, isPathLetterSequenceValid
- [x] T011 `pickPathLetterPlan.ts` + tests
- [x] T012 `embedSegmentsOnPath.ts` — segment-only fixed cells + tests
- [x] T013 `labelMazeCells` — optional `fixedLabels`
- [x] T014 `generateLevel` — path plan retries + fallback
- [x] T015 ADR-0010 → accepted; spec/plan → implemented

## Verify

- [x] T016 `npm run typecheck && npm run test && npm run build` — 122 tests
