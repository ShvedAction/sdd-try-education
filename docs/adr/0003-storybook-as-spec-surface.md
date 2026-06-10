# ADR-0003: Storybook as UI spec surface

**Дата:** 2026-06-09  
**Статус:** accepted  
**Supersedes:** none

## Контекст

Детские игры требуют тонкой настройки UI-состояний (feedback, encouragement, success). Текстовые specs недостаточны для визуального UX. Нужен исполняемый артефакт для агента и человека.

## Решение

Storybook 8 — обязательная часть SDD pipeline:

1. Каждый feature spec содержит таблицу required stories
2. DoD требует story coverage до завершения фичи
3. Inner dev loop агента: `npm run storybook` наряду с `npm run dev`
4. Одна story = одно UI-состояние (не комбинировать)

## Обоснование

- Визуальная верификация acceptance criteria
- Standalone demo без полного game flow
- Агент видит состояния без запуска полной игры
- Соответствует практике design systems и edu game projects (wordcraft, BuzzySpell)

## Рассмотренные альтернативы

### Только screenshots в spec

- Минусы: устаревают, не интерактивны
- Отклонено

### Только e2e Playwright для UI states

- Минусы: медленный inner loop, тяжелее для агента
- Отклонено для MVP (Playwright — release-level опционально)

## Последствия

- Storybook в devDependencies каждого game-repo
- `templates/game-repo/storybook-template/` для scaffold
- `sdd-specify` всегда включает stories table

## Compliance

- [x] Соответствует constitution.md
- [x] Отражено в definition-of-done.md
