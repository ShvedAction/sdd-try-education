# Architecture: Edu Games Platform

**Дата:** 2026-06-09  
**Статус:** approved

## Overview

Multi-repo платформа: meta (`cur_agnt`) + N game-repos + будущий orchestrator.

```mermaid
flowchart TB
    subgraph meta [cur_agnt meta-repo]
        SKILLS[.cursor/skills]
        TPL[templates/]
        ROAD[platform-roadmap]
    end
    subgraph games [game-repos]
        G1["@edu/game-alphabet"]
        G2["@edu/game-reading"]
        G3["@edu/game-writing"]
    end
    subgraph orch [edu-orchestrator future]
        SHELL[Shell app]
    end
    meta --> G1
    meta --> G2
    SKILLS -.-> G1
    G1 --> SHELL
    G2 --> SHELL
    G3 --> SHELL
```

## Game-repo internal structure

```
game-alphabet/
├── src/
│   ├── machines/       # XState v5
│   ├── components/
│   ├── hooks/
│   ├── types/
│   ├── Game.tsx
│   └── index.ts        # export Game, types
├── .storybook/
├── docs/sdd/
├── specs/
└── package.json        # @edu/game-alphabet
```

## Layering

| Layer | Responsibility | Tech |
|-------|----------------|------|
| Logic | Rules, scoring, progression | XState, pure functions |
| UI | Render, events | React components |
| Storage | Progress | localStorage MVP |
| Spec surface | UI states | Storybook 8 |

## SDD artifact flow

```
brain-dump → sdd-init → constitution, PRD, ADR
         → sdd-specify → spec.md
         → sdd-plan → plan.md, data-model.md
         → sdd-tasks → tasks.md
         → implement + stories
         → sdd-maintain (1→n changes)
```

## Integration (future)

Game export:

```typescript
export { Game } from './Game';
export type { GameProps, GameProgress, GameResult } from './types';
```

Host protocol: `[TBD]` — ADR in `edu-orchestrator`.

## Deployment

| Repo | MVP deploy |
|------|------------|
| game-* | Vercel/Netlify static |
| orchestrator | Next.js or Vite host — later |

## Related ADRs

- [0001-record-architecture-decisions.md](../adr/0001-record-architecture-decisions.md)
- [0002-one-game-one-repo.md](../adr/0002-one-game-one-repo.md)
- [0003-storybook-as-spec-surface.md](../adr/0003-storybook-as-spec-surface.md)
