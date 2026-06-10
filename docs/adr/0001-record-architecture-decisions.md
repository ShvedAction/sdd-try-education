# ADR-0001: Record architecture decisions

**Дата:** 2026-06-09  
**Статус:** accepted  
**Supersedes:** none

## Контекст

Проект использует spec-driven development с несколькими репозиториями и AI-assisted разработкой. Нужен формальный процесс фиксации архитектурных решений.

## Решение

Использовать Architecture Decision Records (ADR) в `docs/adr/` по формату Nygard:

- `NNNN-kebab-title.md`
- Статусы: proposed | accepted | deprecated | superseded

## Обоснование

- AI-агенты и разработчик видят **почему** выбрано решение
- Предотвращает повторные дебаты и architectural drift
- Связь с constitution: ADR не может противоречить constitution

## Последствия

- Каждое значимое tech-решение → ADR до implement
- `sdd-plan` и `sdd-maintain` создают ADR при architectural changes

## Compliance

- [x] Соответствует constitution.md
