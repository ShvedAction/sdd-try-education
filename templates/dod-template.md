# Definition of Done

**Проект:** [PROJECT_NAME]  
**Версия:** [VERSION]  
**Дата:** [DATE]

## DoD: фича (spec-level)

Фича считается **готовой**, когда выполнены **все** пункты:

### Spec & docs

- [ ] `specs/NNN-*/spec.md` approved и соответствует constitution
- [ ] Все acceptance criteria из spec покрыты кодом или stories
- [ ] Glossary обновлён, если появились новые термины
- [ ] PRD синхронизирован, если scope изменился при реализации

### Code

- [ ] TypeScript strict — без ошибок (`npm run typecheck`)
- [ ] Lint clean (`npm run lint`)
- [ ] Game logic в state machine / pure functions, UI тонкий
- [ ] Нет PII детей в коде, логах, localStorage keys

### Storybook

- [ ] Каждый новый интерактивный компонент имеет stories
- [ ] Каждое значимое UI-состояние — отдельная story
- [ ] Game flow scenarios покрыты stories или `play()` functions
- [ ] `npm run storybook` запускается без orchestrator

### Tests

- [ ] Unit tests для game logic (state machine transitions)
- [ ] Component tests для критичного UI
- [ ] `npm run test` green

### Accessibility & UX

- [ ] Touch targets ≥ 44×44px
- [ ] Ободряющая обратная связь (без негатива для целевого возраста)
- [ ] WCAG AA для новых UI-элементов

### Tasks

- [ ] Все задачи в `tasks.md` отмечены `[x]`
- [ ] Verifier role прошёл review

## DoD: игра (game-repo level)

- [ ] Standalone: `npm run dev` и `npm run storybook` работают
- [ ] npm package export: `Game` + types
- [ ] Constitution compliance check пройден
- [ ] MVP user stories из PRD реализованы

## DoD: релиз (release-level)

- [ ] Playwright E2E для критичных flows (если настроен)
- [ ] Нет secrets в репозитории
- [ ] ADR для всех архитектурных решений релиза
