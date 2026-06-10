# Subagent role model

Ролевая модель для SDD workflow в Cursor. Для solo-разработки — skills + Task tool, без отдельного orchestrator-сервиса.

## Roles

| Роль | Когда | Вход → Выход | subagent_type |
|------|-------|--------------|---------------|
| **Analyst** | Brain dump intake | dump → problem brief | `generalPurpose` |
| **Product** | PRD, glossary, DoD | brief → PRD, stories | `generalPurpose` |
| **UX Designer** | Child UX | PRD → ux-principles, story list | `generalPurpose` |
| **Architect** | ADR, architecture | PRD → ADR, architecture.md | `generalPurpose` |
| **Planner** | Tasks | spec+plan → tasks.md | `generalPurpose` |
| **Implementer** | Code + stories | tasks → src/, *.stories.tsx | agent (default) |
| **Verifier** | DoD, a11y | code+spec → review report | `explore` (readonly) |

## Skill mapping

| Phase | Skill | Primary role |
|-------|-------|--------------|
| Bootstrap | `sdd-init` | Analyst + Product + Architect |
| Feature spec | `sdd-specify` | Product |
| Technical plan | `sdd-plan` | Architect |
| Task breakdown | `sdd-tasks` | Planner |
| Implementation | (agent mode) | Implementer |
| Review | manual / explore | Verifier |
| Changes | `sdd-maintain` | Product + Architect |
| Domain | `sdd-edu-games` | UX Designer |

## Handoff rules

1. Передавать **markdown-артефакты**, не всю историю чата
2. Implementer читает: constitution, spec, plan, tasks
3. Verifier читает: spec, DoD, stories list
4. Phase gate между ролями — approval в чате или AskQuestion

## Parallel work

- `[P]` tasks в tasks.md — можно параллельные explore/generalPurpose subagents
- Storybook stories и unit tests — кандидаты на параллель после core logic

## When to spawn subagents

| Situation | Action |
|-----------|--------|
| Large codebase exploration | `explore` subagent |
| Independent story files | parallel Implementer tasks |
| DoD audit | `explore` readonly Verifier |
| Single small task | no subagent, direct implement |
