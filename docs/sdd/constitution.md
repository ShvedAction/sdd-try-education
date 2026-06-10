# Constitution: Edu Games Platform (meta)

**Версия:** 1.0.0  
**Дата:** 2026-06-09  
**Тип репозитория:** `meta`  
**Статус:** approved

## Назначение

Meta-репозиторий SDD-инфраструктуры и roadmap платформы браузерных обучающих игр для детей. Здесь живут skills, шаблоны и платформенные артефакты. Каждая игра — отдельный game-repo.

## Неприкосновенные принципы

### 1. Spec-driven development

Спецификация — source of truth. Код, stories и тесты — производные. Без approved `spec.md` — не писать feature code.

### 2. One game = one repo = one npm package

- Пакет: `@edu/game-[slug]`
- Orchestrator (`edu-orchestrator`) — отдельный repo, позже
- Game host protocol: `[TBD]` — ADR при создании orchestrator

### 3. Privacy-first

- Не собирать PII детей в MVP
- COPPA-aware: local-first прогресс
- Без сторонних трекеров в MVP

### 4. Positive UX

- Ободряющая обратная связь для целевого возраста
- Без негативных сообщений для 3–5 лет

### 5. Accessibility

- WCAG AA минимум
- Touch targets ≥ 44×44px

### 6. Storybook contract

- Каждый интерактивный UI-компонент — Storybook stories
- Story = одно конкретное состояние
- Game flow scenarios — stories или `play()`
- DoD не выполнен без story coverage

### 7. Standalone

- Каждая игра: `npm run dev` + `npm run storybook` без orchestrator

### 8. Tech stack (MVP game-repo)

- TypeScript strict, React, Vite
- XState v5, Tailwind, Vitest, Storybook 8
- Артефакты: **русский**; identifiers: **английский**

### 9. Architecture

- Game logic в state machines / pure functions
- UI — тонкий слой React

### 10. No dark patterns

- Без скрытых paywall, манипулятивных таймеров, принудительной рекламы

## Non-goals (платформа, MVP)

- Orchestrator и единый shell — не в v0.1
- Родительский dashboard — не в v0.1 первой игры
- Регистрация и аккаунты детей — не в MVP
- Мультиплеер и социальные функции — не в MVP
- Backend / Next.js — только после serverless MVP

## Governance

- Архитектурные изменения — только через ADR
- Изменения требований после v0.1 — через `sdd-maintain` + `changes/`
- Нарушения constitution — блокер

## Связанные документы

- [definition-of-done.md](./definition-of-done.md)
- [architecture.md](./architecture.md)
- [AGENTS.md](../../AGENTS.md)
