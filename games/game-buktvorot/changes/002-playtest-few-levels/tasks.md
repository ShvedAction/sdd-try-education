# Tasks: changes/002-playtest-few-levels

**Статус:** approved — ready to implement

## Phase 1: KeyboardMap

- [ ] T001 Спроектировать раскладку ЙЦУКЕН (grid клавиш, data-driven positions)
- [ ] T002 `KeyboardMap` + CSS module + stories (Default, HeadsHighlighted, WrongKeyFlash)
- [ ] T003 Связать цвета направлений с `DirectionHints` / ux-principles

## Phase 2: Layout

- [ ] T004 `GameScreenView` two-column breakpoint + stories NarrowViewport
- [ ] T005 Перенести Старт в header **или** `LevelStartOverlay` (по approval)
- [ ] T006 Bootcamp overlay (level 1, skippable) — минимальный текст + highlight

## Phase 3: Integration

- [ ] T007 Подключить last pressed key в context для wrong-key flash `[ASSUMED]`
- [ ] T008 Обновить `GameScreen` stories; deprecate или wrapper для `ControlMap`
- [ ] T009 ux-principles + spec-delta archive → merge в `specs/001-core-loop/spec.md`

## Phase 4: Verify

- [ ] T010 Storybook visual check; `npm run test && npm run build`
