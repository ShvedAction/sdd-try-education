# AGENTS.md — Букворот (@edu/game-buktvorot)

## Overview

Touch-typing maze game for ages 7–9. Keyboard controls via letter queues. Vite + React + XState + Storybook.

## Node.js

Requires **Node ≥ 22.12** (`.nvmrc` → `22`). See skill `sdd-dev-env`.

```bash
nvm use
node -v
```

## Commands

```bash
nvm use && npm install
npm run dev
npm run storybook
npm run typecheck
npm run lint
npm run test
npm run build
```

## Structure

```
src/machines/     gameMachine.ts
src/lib/          maze, queues, keyboard (pure, tested)
src/components/   MazeView, ControlMap, LivesIndicator
src/context/      GameProvider, useGame()
docs/sdd/         constitution, PRD, DoD
docs/adr/         incl. 0004-testing-strategy
specs/            feature specs (next: sdd-specify)
```

## SDD

1. Read `docs/sdd/constitution.md` and ADR-0004 before coding
2. New feature: `sdd-specify` → `sdd-plan` → `sdd-tasks`
3. Logic in machine, not useEffect
4. Every UI state → Storybook story

## Boundaries

**Never:** business rules in hooks/useEffect; skip tests for machine transitions; implement without spec.md
