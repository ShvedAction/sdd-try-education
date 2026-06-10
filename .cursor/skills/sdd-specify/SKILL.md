---
name: sdd-specify
description: >-
  Create feature-level spec.md from PRD section for a game mechanic or screen.
  Use when adding a new feature inside an existing game repo, before planning or
  coding. Outputs specs/NNN-name/spec.md with Storybook story requirements.
---

# SDD Specify — PRD → feature spec

Creates `specs/NNN-feature-name/spec.md` for a **feature inside a game**, not a new game (use `sdd-init` for new game repos).

## Prerequisites

- [ ] `docs/sdd/constitution.md` exists
- [ ] `docs/sdd/prd.md` has relevant user story section
- [ ] Feature scope agreed with user

## Workflow

1. Read constitution, PRD section, glossary
2. Read `sdd-edu-games` for domain constraints
3. Assign next spec ID: `specs/NNN-kebab-name/` (NNN zero-padded)
4. Fill `templates/spec-template.md`
5. Include **Storybook stories table** — required states per component
6. Given-When-Then for all functional requirements
7. List edge cases and explicit out-of-scope
8. AskQuestion for approval before marking spec `approved`

## Quality checklist

- [ ] Technology-agnostic requirements (what, not how)
- [ ] Testable acceptance criteria
- [ ] Story names map to acceptance criteria
- [ ] `[ASSUMED]` / `[TBD]` for gaps
- [ ] Constitution compliance (Storybook, child UX, privacy)

## Output

```
specs/NNN-feature-name/
└── spec.md
```

## Handoff

Approved spec → `sdd-plan`
