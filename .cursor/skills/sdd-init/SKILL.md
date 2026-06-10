---
name: sdd-init
description: >-
  Bootstrap SDD artifacts from a raw brain dump: constitution, PRD, DoD, ADR,
  glossary, AGENTS.md. Use when starting a new project, game repo, or when the
  user provides messy ideas, brain dump, or asks to initialize spec-driven
  development from scratch.
---

# SDD Init — brain dump → artifacts

Transform unstructured brain dumps into project SDD artifacts via confidence-gated workflow.

**Language:** Russian for artifacts; English for code identifiers.

## Critical: use AskQuestion

When confidence < 95% or at approval gates, **use AskQuestion** — not plain-text questions.

## Workflow

```
INTAKE → EXTRACT → SCORE → [if <95%: ASK] → DRAFT → APPROVAL → WRITE
```

### 1. Intake

Accept chaos: voice transcripts, bullets, tangents, contradictions. Do not clarify yet.

If dump < 200 words → flag `extended_elicitation_required`.

### 2. Extract signals

From dump (+ codebase exploration if brownfield):

- Problem, goals, success, scope, non-goals
- Contradictions
- Repo type: `meta` | `game` | `orchestrator`
- Multi-game → `platform-roadmap.md` phasing, one repo per game

**Brownfield:** use Explore subagent or Grep/Read before scoring.

### 3. Confidence score

Read [references/confidence-rubric.md](references/confidence-rubric.md). Score 5×20, total /100.

Also read [references/edu-games-checklist.md](references/edu-games-checklist.md) for edu domain gaps.

### 4. Clarify (if < 95%)

Use [references/question-bank.md](references/question-bank.md). Max 3–5 questions/round. Recalculate after each round.

### 5. Anti-sycophancy

During intake and draft:

- Take a position: what's strong vs weak in the dump
- Challenge vague demand ("users want X" → who, what evidence?)
- Name undefined terms ("better UX" → faster? fewer clicks?)
- Score conservatively when gaps found

**Banned:** "interesting approach", "could work", "you might consider"

### 6. Generate draft

Read [references/artifact-outputs.md](references/artifact-outputs.md). Fill templates from `templates/`:

| Artifact | Template |
|----------|----------|
| constitution | `templates/constitution-template.md` or `templates/game-repo/` |
| prd | `templates/prd-template.md` |
| DoD | `templates/dod-template.md` |
| glossary | `templates/glossary-template.md` |
| ux-principles | `templates/ux-principles-template.md` |
| AGENTS.md | `templates/agents-template.md` |
| ADRs | `templates/adr-template.md` |

Mark unknowns: `[ASSUMED]`, `[TBD]`. Minimum 3 non-goals.

**Default tech stack** (propose, confirm via AskQuestion before ADR):

- Vite + React + TS strict, XState v5, Tailwind, Vitest, Storybook 8
- localStorage MVP, no auth

Read `sdd-edu-games` skill for domain rules.

### 7. Approval gate

AskQuestion:

- "Approved" — write files
- "Needs changes" — revise draft
- "Missing scope" — return to questions
- "Start over" — re-intake

**Do not write files until Approved.**

### 8. Write files

Create directory structure per plan. Save brain dump to `docs/brain-dumps/NNN-*.md` if not already there.

Ensure `.cursor/rules/sdd-governance.mdc` exists (create from template if missing).

## Branches

| Condition | Action |
|-----------|--------|
| `repo-type=meta` | platform-roadmap, skills focus, no game PRD |
| `repo-type=game` | full game PRD, game constitution |
| `repo-type=orchestrator` | platform-prd, game-host protocol ADR TBD |
| Multiple games mentioned | roadmap phasing, each game separate repo |
| dump < 200 words | force extended elicitation |

## Handoff

After init, next steps:

1. Scaffold → read `sdd-dev-env` skill; add `.nvmrc` + `engines`; `nvm use` before `npm install`
2. Feature inside game → `sdd-specify`
3. Domain patterns → `sdd-edu-games`
4. Changes to existing specs → `sdd-maintain` (after v0.1)

## References

- [confidence-rubric.md](references/confidence-rubric.md)
- [question-bank.md](references/question-bank.md)
- [edu-games-checklist.md](references/edu-games-checklist.md)
- [artifact-outputs.md](references/artifact-outputs.md)
