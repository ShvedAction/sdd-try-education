# ADR-0001: Tech stack

**Дата:** 2026-06-09  
**Статус:** accepted

## Контекст

Нужен standalone browser game с клавиатурой, процедурным лабиринтом и SDD/Storybook.

## Решение

- Vite + React 18 + TypeScript strict
- XState v5 — game state
- Tailwind — layout/styling
- Vitest — unit tests (maze, machine, queues)
- Storybook 8 — UI states
- localStorage — progress MVP

## Отклонено

- Phaser/Pixi — избыточно для grid maze
- useReducer only — хуже для inputBlocked timer и сложных flows
- Next.js — не нужен для static game MVP
