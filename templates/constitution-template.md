# Constitution: [PROJECT_NAME]

**Версия:** [VERSION]  
**Дата:** [DATE]  
**Тип репозитория:** [REPO_TYPE] — `meta` | `game` | `orchestrator`  
**Статус:** [STATUS]

## Назначение

[ONE_PARAGRAPH_PURPOSE]

## Неприкосновенные принципы

### 1. [PRINCIPLE_1_NAME]

[PRINCIPLE_1_DESCRIPTION]

### 2. [PRINCIPLE_2_NAME]

[PRINCIPLE_2_DESCRIPTION]

### 3. Privacy-first

- Не собирать PII детей без явного согласия родителей
- COPPA-aware: local-first прогресс по умолчанию
- Минимум аналитики; без сторонних трекеров в MVP

### 4. Positive UX

- Только ободряющая обратная связь для целевой возрастной группы
- Без негативных сообщений об ошибках для младших детей

### 5. Accessibility

- WCAG AA минимум
- Touch targets ≥ 44×44px
- Поддержка клавиатуры и screen reader (для родителей/опекунов)

### 6. Storybook contract

- Каждый интерактивный UI-компонент имеет Storybook stories
- Story = одно конкретное состояние (default, loading, success, encouragement, disabled)
- Game flow scenarios — отдельные stories или `play()` functions
- DoD фичи не выполнен без story coverage

### 7. Standalone

- Игра запускается без orchestrator: `npm run dev` + `npm run storybook`
- npm package export: `Game` component + types

### 8. Tech stack (MVP)

- TypeScript strict, React, Vite
- XState v5 для game logic
- Tailwind + design tokens
- Vitest + Testing Library + Storybook 8
- Identifiers в коде — **английский**; UI-тексты — **русский**

### 9. Architecture

- One game = one repo = one npm package (`@[SCOPE]/game-[NAME]`)
- Game logic в state machines / pure functions; UI — тонкий слой
- Orchestrator protocol: `[TBD]` — ADR при создании orchestrator-repo

### 10. No dark patterns

- Без скрытых paywall, манипулятивных таймеров, принудительной рекламы

## Non-goals

- [NON_GOAL_1]
- [NON_GOAL_2]
- [NON_GOAL_3]

## Governance

- Все spec, plan, tasks и код **обязаны** соответствовать этому документу
- Архитектурные изменения — только через ADR в `docs/adr/`
- Нарушения constitution — блокер для merge

## Связанные документы

- [definition-of-done.md](../docs/sdd/definition-of-done.md)
- [architecture.md](../docs/sdd/architecture.md)
- [AGENTS.md](../../AGENTS.md)
