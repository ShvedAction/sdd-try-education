---
name: sdd-tasks
description: >-
  Break approved spec and plan into phased tasks.md with checkboxes, parallel
  markers, and agent roles. Use before implementation of a feature. Outputs
  actionable task list for incremental vibe-coding with verification gates.
---

# SDD Tasks — plan → tasks.md

## Prerequisites

- [ ] `specs/NNN-*/spec.md` approved
- [ ] `specs/NNN-*/plan.md` approved

## Workflow

1. Read spec, plan, DoD
2. Create `specs/NNN-*/tasks.md` from `templates/tasks-template.md`
3. Break into phases: setup → core logic → UI → stories → verification
4. Each task: `- [ ] TNNN [Role] description`
5. Mark parallelizable: `[P]`
6. Include explicit Storybook tasks per spec story table
7. Final phase: Verifier DoD check

## Task sizing

Each task must be:

- Completable in one agent session
- Independently verifiable
- Small enough to review (not "build entire game")

**Good:** "T005 Implementer Add LetterCard.stories.tsx — states Default, Success, Encouragement"

**Bad:** "T005 Implementer Build alphabet game"

## Roles

| Role | Tasks |
|------|-------|
| Architect | ADR, data model, machine design |
| Implementer | Code + stories |
| Verifier | DoD, tests, constitution check |

## Dependencies

Document in tasks.md:

```
T001 → T002 → T004
T003 [P] T002
```

## Handoff

Execute tasks in order. After each task: update checkbox `[x]`.

All tasks done → Verifier phase → `sdd-maintain` if scope drifted.
