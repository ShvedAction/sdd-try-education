# SDD — шпаргалка команд

Что писать в чат Cursor. Skills подхватываются по имени или по смыслу фразы.

## Пайплайн

```
brain dump → sdd-init → sdd-specify → sdd-plan → sdd-tasks → код → verify
                                    ↘ после v0.1: sdd-maintain
```

## Команды

| Когда | Напиши в чат |
|-------|----------------|
| Новая игра / brain dump | `sdd-init` + вложи или укажи `docs/brain-dumps/…` |
| Новая фича в игре | `sdd-specify` + US/эпик (напр. «US-007 звук») |
| Спека утверждена | `sdd-plan` для `specs/NNN-…` |
| План утверждён | `sdd-tasks` для `specs/NNN-…` |
| Меняем после релиза | `sdd-maintain` + что поменять |
| Доменные правила детских игр | подключи `sdd-edu-games` |
| Перед `npm install` | `sdd-dev-env` (Node 22, `nvm use`) |

## Примеры фраз

```
sdd-init — brain dump в games/game-buktvorot/docs/brain-dumps/002-init-record.md

sdd-specify 007-sound — звук при правильном ответе

sdd-plan spec 006-procedural-maze

sdd-tasks spec 006 — реализуй по tasks.md

sdd-maintain — добавь FR-006 localStorage в PRD и change proposal
```

## Где что лежит

| Артефакт | Путь |
|----------|------|
| Constitution, PRD | `docs/sdd/` (платформа) или `games/…/docs/sdd/` |
| Фича | `specs/NNN-name/spec.md` → `plan.md` → `tasks.md` |
| Изменения после v0.1 | `changes/NNN-name/` |
| ADR | `docs/adr/` |

## Игра Bukvorot

```bash
cd games/game-buktvorot
nvm use && npm run storybook   # UI states
npm run test && npm run build  # после фичи
```

Текущие спеки: `games/game-buktvorot/specs/` (001 core loop, 002 finish, 006 maze, …).

## Правила

- Спека / план — **approved** перед кодом
- UI — Storybook stories из spec
- Артефакты на русском, код на английском
- Коммит — только по запросу
