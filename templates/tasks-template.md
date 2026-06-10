# Tasks: [FEATURE_NAME]

**Spec:** [SPEC_PATH]  
**Plan:** [PLAN_PATH]  
**Дата:** [DATE]  
**Статус:** [STATUS]

## Phase 1: [PHASE_NAME]

> Goal: [PHASE_GOAL]

- [ ] T001 [ROLE] [TASK_DESCRIPTION]
- [ ] T002 [ROLE] [TASK_DESCRIPTION]
- [ ] T003 [P] [ROLE] [PARALLEL_TASK]

## Phase 2: [PHASE_NAME]

> Goal: [PHASE_GOAL]

- [ ] T004 [ROLE] [TASK_DESCRIPTION]
- [ ] T005 [ROLE] Storybook: [COMPONENT] states [state1, state2, state3]
- [ ] T006 [ROLE] [TASK_DESCRIPTION]

## Phase 3: Verification

- [ ] T007 Verifier DoD check по [definition-of-done.md](../../docs/sdd/definition-of-done.md)
- [ ] T008 Verifier `npm run test` green
- [ ] T009 Verifier `npm run storybook` — все stories из spec отображаются
- [ ] T010 [ROLE] Sync PRD/spec если scope изменился при implement

## Legend

- `[P]` — можно выполнять параллельно с соседней `[P]` задачей
- Roles: Analyst | Product | UX | Architect | Planner | Implementer | Verifier

## Dependencies

```
T001 → T002 → T004
T003 [P] T002
T004 → T005 → T007
```
