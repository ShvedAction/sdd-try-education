---
name: sdd-maintain
description: >-
  Sync PRD, ADR, specs when requirements change on an existing game (1→n).
  Use when updating requirements after v0.1, detecting spec drift, or archiving
  completed changes. Manages changes/ folder without OpenSpec CLI.
---

# SDD Maintain — lifecycle & change tracking

For **changes to existing behavior** after playable baseline. Not for greenfield (use `sdd-init`).

## When to use

- "Добавь звук при правильном ответе"
- "Забыли требование в spec"
- After implement: scope differed from PRD
- Post-merge artifact sync

## Change workflow

```
PROPOSE → APPROVE → IMPLEMENT → ARCHIVE
```

### 1. Propose

Create `changes/NNN-kebab-name/`:

```
changes/003-add-sound-feedback/
├── proposal.md      # templates/change-proposal-template.md
├── tasks.md         # optional, if non-trivial
└── spec-delta.md    # ADDED/MODIFIED/REMOVED requirements
```

### 2. Classify change

| Type | Action |
|------|--------|
| cosmetic | Update stories only; note in proposal |
| behavioral | PRD + spec delta + tasks |
| architectural | New ADR + architecture.md + plan update |

### 3. Drift detection

Compare:

- `specs/*/spec.md` vs code/stories
- `docs/sdd/prd.md` vs implemented stories
- constitution vs practices (Storybook coverage, PII, etc.)

Report gaps; do not auto-fix without approval.

### 4. Approve

AskQuestion on proposal before implement.

### 5. Implement

Follow `changes/*/tasks.md` or create via `sdd-tasks` for the delta.

### 6. Archive

Merge approved delta into canonical artifacts:

- `spec-delta.md` → `specs/NNN-*/spec.md`
- PRD section update
- glossary if new terms
- Delete or mark `changes/NNN-*/` as archived in proposal frontmatter

### 7. Constitution check

Every change must pass constitution rules before archive.

## OpenSpec compatibility

Structure mirrors OpenSpec `changes/` pattern but uses project skills — no `openspec` CLI required.

## Handoff

- New feature (0→1) → `sdd-specify`
- New game → `sdd-init` in new repo
