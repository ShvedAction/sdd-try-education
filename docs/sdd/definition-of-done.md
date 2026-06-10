# Definition of Done

**Проект:** Edu Games Platform  
**Версия:** 1.0.0  
**Дата:** 2026-06-09

## DoD: фича (spec-level)

### Spec & docs

- [ ] `specs/NNN-*/spec.md` approved, соответствует constitution
- [ ] Acceptance criteria покрыты кодом и stories
- [ ] Glossary обновлён при новых терминах
- [ ] PRD синхронизирован при scope drift

### Code

- [ ] `npm run typecheck` — без ошибок
- [ ] `npm run lint` — clean
- [ ] Game logic в machines / pure functions
- [ ] Нет PII детей в коде и storage

### Storybook

- [ ] Новые интерактивные компоненты имеют stories
- [ ] Каждое значимое UI-состояние — отдельная story
- [ ] Game flows — scenario stories
- [ ] `npm run storybook` без orchestrator

### Tests

- [ ] Unit tests для game logic
- [ ] `npm run test` green

### Accessibility & UX

- [ ] Touch targets ≥ 44×44px
- [ ] Ободряющая обратная связь (без негатива для 3–5)
- [ ] WCAG AA для новых элементов

### Tasks

- [ ] Все задачи в `tasks.md` — `[x]`
- [ ] Verifier review пройден

## DoD: игра (game-repo)

- [ ] Standalone: dev + storybook + test
- [ ] Export: `Game` + types
- [ ] MVP user stories из PRD реализованы
- [ ] Constitution compliance

## DoD: meta-repo (cur_agnt)

- [ ] Skills и templates актуальны
- [ ] Platform roadmap отражает статус игр
- [ ] Brain dumps архивированы в `docs/brain-dumps/`
