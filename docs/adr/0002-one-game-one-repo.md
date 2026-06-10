# ADR-0002: One game = one repository

**Дата:** 2026-06-09  
**Статус:** accepted  
**Supersedes:** none

## Контекст

Планируется серия игр (алфавит, чтение, письмо). Нужно выбрать структуру репозиториев.

## Решение

- Одна игра = один git repo = один npm package (`@edu/game-[slug]`)
- Meta-repo (`cur_agnt`) — skills, templates, platform roadmap
- Orchestrator (`edu-orchestrator`) — отдельный repo, когда 2+ игры готовы
- Локальная связь: pnpm `workspace:*` или `file:` при разработке orchestrator

## Обоснование

- Независимые циклы релизов per game
- Каждая игра standalone (dev, storybook, test)
- Чёткие границы для SDD-артефактов (свой PRD per game)
- Orchestrator не блокирует разработку первой игры

## Рассмотренные альтернативы

### Monorepo всех игр

- Плюсы: shared tooling в одном месте
- Минусы: coupling, тяжелее для solo, смешение SDD scope
- Отклонено

### Одна repo без пакетов

- Плюсы: проще старт
- Минусы: нет переиспользования в orchestrator, плохие границы
- Отклонено

## Последствия

- При новой игре: новый repo + `sdd-init` + копия skills
- Shared UI — опциональный `@edu/shared-ui` в orchestrator repo позже

## Compliance

- [x] Соответствует constitution.md
- [x] Отражено в architecture.md
