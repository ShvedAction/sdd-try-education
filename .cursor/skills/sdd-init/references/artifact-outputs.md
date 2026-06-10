# Artifact outputs by repo type

## meta (cur_agnt bootstrap)

| File | Template |
|------|----------|
| `docs/sdd/constitution.md` | `templates/constitution-template.md` |
| `docs/sdd/project-overview.md` | freeform from dump |
| `docs/sdd/platform-roadmap.md` | games list, order, orchestrator TBD |
| `docs/sdd/definition-of-done.md` | `templates/dod-template.md` |
| `docs/sdd/glossary.md` | `templates/glossary-template.md` |
| `docs/sdd/ux-principles.md` | `templates/ux-principles-template.md` |
| `docs/sdd/architecture.md` | multi-repo diagram + decisions |
| `docs/sdd/subagents.md` | role model |
| `docs/adr/0001-*.md` | ADR process |
| `docs/adr/0002-one-game-one-repo.md` | fixed |
| `docs/adr/0003-storybook-as-spec-surface.md` | fixed |
| `AGENTS.md` | `templates/agents-template.md` |

## game (single game repo)

Same as meta minus `platform-roadmap.md`. Add:
- `docs/sdd/prd.md` — one game PRD
- `docs/sdd/constitution.md` — from `templates/game-repo/constitution-template.md`
- ADR `0001-tech-stack.md` — Vite, XState, Storybook

## orchestrator (later)

- `docs/sdd/platform-prd.md`
- `docs/adr/NNNN-game-host-protocol.md`
