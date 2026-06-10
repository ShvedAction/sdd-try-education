# AGENTS.md — Edu Games Platform (meta)

## Project overview

Meta-repo for SDD skills, templates, and platform roadmap. Browser educational games for children (alphabet, reading, writing). Each game lives in a separate `game-*` repository.

## Node.js (nvm)

Platform default: **Node 22 LTS** (see `.nvmrc` and skill `sdd-dev-env`).

```bash
nvm use          # in repo root or games/game-*/
node -v          # expect v22.x
```

Do not use Node 18 (EOL). Node 20 works but prefer 22+.

## Key commands

This meta-repo has no application runtime. For game repos:

```bash
nvm use && npm install
npm run dev          # standalone game host
npm run storybook    # UI states & scenarios
npm run typecheck
npm run lint
npm run test
npm run build
```

## Project structure

```
docs/sdd/            # constitution, roadmap, DoD, glossary, UX
docs/adr/            # architecture decision records
docs/brain-dumps/    # raw intake (not source of truth)
templates/           # artifact templates + game-repo scaffold
changes/             # change proposals (1→n), via sdd-maintain
.cursor/skills/      # SDD skill suite
.cursor/rules/       # governance + react-edu-games
```

## SDD workflow

1. Brain dump → `sdd-init` skill → approved artifacts
2. New game → separate repo, copy skills, `sdd-init` again
3. Feature in game → `sdd-specify` → `sdd-plan` → `sdd-tasks` → implement
4. Requirement changes after v0.1 → `sdd-maintain` + `changes/`

## Code style (game repos)

- TypeScript strict, named exports
- Game logic in `src/machines/`, UI in `src/components/`
- Russian UI strings, English identifiers
- Storybook co-located with components

## Boundaries

### Allowed without asking

- Read files, run lint/typecheck/test/storybook in game repos
- Edit SDD artifacts and skills in this meta-repo

### Ask first

- Install/remove packages
- Create new game repository
- Architectural changes without ADR
- Commit and push

### Never

- Commit secrets or `.env`
- Collect child PII without parent flow
- Implement game features without approved spec.md
- Skip Storybook for new interactive UI

## Key files

- `docs/sdd/constitution.md` — non-negotiable rules
- `docs/sdd/platform-roadmap.md` — game sequence
- `docs/sdd/definition-of-done.md` — done criteria
- `docs/sdd/subagents.md` — agent roles
- `.cursor/skills/sdd-init/SKILL.md` — bootstrap entry point
