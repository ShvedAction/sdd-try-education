# AGENTS.md — [PROJECT_NAME]

## Project overview

[ONE_SENTENCE: stack, repo type, purpose]

## Key commands

```bash
npm install
npm run dev          # standalone game host
npm run storybook    # UI states & scenarios
npm run typecheck
npm run lint
npm run test
npm run build
```

## Project structure

```
src/                 # game source, export Game component
src/**/*.stories.tsx # Storybook (or stories/)
docs/sdd/            # constitution, PRD, DoD, glossary
docs/adr/            # architecture decision records
specs/               # feature specs (NNN-name/)
.changes/            # change proposals (1→n updates)
.cursor/skills/      # SDD skills
```

## SDD workflow

1. Brain dump → `sdd-init` skill
2. Feature → `sdd-specify` → `sdd-plan` → `sdd-tasks`
3. Implement with Storybook-first
4. Changes to existing behavior → `sdd-maintain` + `changes/`

## Code style

- TypeScript strict, named exports
- Game logic in `src/machines/` or pure functions
- UI components in `src/components/`
- Russian UI strings, English identifiers

## Boundaries

### Allowed without asking

- Read files, run lint/typecheck/test/storybook
- Edit files within current approved spec scope

### Ask first

- Install/remove packages
- Delete files
- Architectural changes without ADR
- Commit and push

### Never

- Commit secrets or `.env`
- Collect PII children without parent flow
- Skip Storybook for new interactive UI
- Implement without approved spec.md

## Key files

- `docs/sdd/constitution.md` — non-negotiable rules
- `docs/sdd/prd.md` — product requirements
- `docs/sdd/definition-of-done.md` — done criteria
- `docs/sdd/subagents.md` — agent roles
