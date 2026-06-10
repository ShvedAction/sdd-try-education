# PRD: Platform (meta-level)

**Версия:** 1.0.0  
**Дата:** 2026-06-09  
**Статус:** approved  
**Scope:** meta-repo `cur_agnt` — не PRD отдельной игры

> PRD конкретной игры (Алфавит, Чтение, …) создаётся в game-repo через `sdd-init`.

## Проблема

Нужна воспроизводимая среда для создания детских обучающих игр с SDD-дисциплиной, без vibe-coding drift.

## Цели meta-repo

1. Skills и templates для brain dump → артефакты
2. Platform roadmap и governance
3. Шаблон game-repo для быстрого старта новой игры

## User stories (meta)

### US-M01: SDD bootstrap

**Как** разработчик, **я хочу** прогнать brain dump через `sdd-init`, **чтобы** получить constitution, PRD, ADR без ручного копирования шаблонов.

**Acceptance criteria:**

- [x] Given brain dump в `docs/brain-dumps/`, When sdd-init approved, Then артефакты в `docs/sdd/`
- [x] Given новый game-repo, When копирую skills+templates, Then `sdd-init` работает с `repo-type=game`

### US-M02: Feature pipeline

**Как** разработчик, **я хочу** specify → plan → tasks, **чтобы** реализовывать фичи по gates.

**Acceptance criteria:**

- [x] Skills sdd-specify, sdd-plan, sdd-tasks существуют
- [ ] Given approved spec, When implement без spec, Then governance rule блокирует

### US-M03: Change tracking

**Как** разработчик, **я хочу** `sdd-maintain` + `changes/`, **чтобы** менять требования после v0.1 с audit trail.

**Acceptance criteria:**

- [x] Skill sdd-maintain и шаблон change-proposal существуют
- [ ] Используется после playable v0.1 первой игры

## Игры (out of scope этого PRD)

Детальные PRD игр — в отдельных repos. См. [platform-roadmap.md](./platform-roadmap.md).

| Игра | Repo | PRD location |
|------|------|--------------|
| Алфавит | `game-alphabet` | `docs/sdd/prd.md` (в game-repo) |
| Чтение | `game-reading` | TBD |
| Письмо | `game-writing` | TBD |

## Non-goals (meta-repo)

- Реализация игрового кода в `cur_agnt`
- Orchestrator shell
- Production deploy платформы
