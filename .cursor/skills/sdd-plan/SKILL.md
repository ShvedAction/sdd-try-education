---
name: sdd-plan
description: >-
  Create technical plan and data model from an approved feature spec. Use after
  sdd-specify when architecture and file-level approach are needed before tasks.
  Outputs plan.md, data-model.md, and ADRs for architectural decisions.
---

# SDD Plan — spec → technical plan

## Prerequisites

- [ ] `specs/NNN-*/spec.md` status: approved
- [ ] `docs/sdd/constitution.md` read

## Workflow

1. Read spec + constitution + existing `docs/sdd/architecture.md`
2. Constitution check (Storybook, XState, standalone, privacy)
3. Create in `specs/NNN-*/`:
   - `plan.md` from `templates/plan-template.md`
   - `data-model.md` from `templates/data-model-template.md`
4. For each architectural decision → new `docs/adr/NNNN-*.md`
5. Map spec Storybook table → concrete file paths in plan
6. AskQuestion for approval

## ADR triggers

Create ADR when deciding:

- New dependency (package)
- State management approach change
- Storage strategy change
- API/integration addition

Do **not** implement without ADR for architectural changes.

## Default patterns (edu games)

- Game logic → `src/machines/[feature].machine.ts`
- UI → `src/components/[Feature]/`
- Stories → `src/components/[Feature]/[Component].stories.tsx`
- Tests → colocated `*.test.ts` or `__tests__/`

## Handoff

Approved plan → `sdd-tasks`
