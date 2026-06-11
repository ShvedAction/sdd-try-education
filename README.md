# cur_agnt — Edu Games SDD Platform

Meta-репозиторий spec-driven development для серии браузерных обучающих игр для детей.

## Что здесь

- **Skills** (`.cursor/skills/`) — brain dump → PRD → spec → plan → tasks → maintain
- **Templates** (`templates/`) — constitution, PRD, ADR, game-repo scaffold
- **Artifacts** (`docs/sdd/`) — constitution, roadmap, DoD, glossary
- **Rules** (`.cursor/rules/`) — SDD governance

## Node.js

**Node 22 LTS** через nvm (`.nvmrc` в корне). Skill: `sdd-dev-env`. Не использовать Node 18.

```bash
nvm use && node -v
```

## Быстрый старт

1. Напишите brain dump в `docs/brain-dumps/`
2. Вызовите skill `sdd-init` в Cursor
3. После approval — scaffold game-repo; `nvm use` → `npm install`

## Roadmap

См. [docs/sdd/platform-roadmap.md](docs/sdd/platform-roadmap.md).

Первая игра: **Алфавит** → отдельный repo `game-alphabet`.

## Skills

Шпаргалка: [docs/sdd/commands.md](docs/sdd/commands.md)

| Skill | Назначение |
|-------|------------|
| `sdd-init` | Brain dump → bootstrap artifacts |
| `sdd-specify` | PRD → feature spec |
| `sdd-plan` | Spec → technical plan |
| `sdd-tasks` | Plan → tasks.md |
| `sdd-maintain` | Sync artifacts (1→n changes) |
| `sdd-edu-games` | Domain rules for child edu games |
| `sdd-dev-env` | Node 22 + nvm before npm install |

## Decisions

- Одна игра = один repo = npm package
- Storybook обязателен для UI states
- Артефакты на русском, код на английском
