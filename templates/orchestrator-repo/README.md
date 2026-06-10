# Orchestrator repo template (будущее)

Создавать при наличии 2+ game-repos.

```
edu-orchestrator/
├── apps/shell/              # Vite или Next.js host
├── packages/shared-ui/      # опционально
├── docs/sdd/platform-prd.md
├── docs/adr/NNNN-game-host-protocol.md
└── pnpm-workspace.yaml
```

## Game host protocol (черновик для ADR)

```typescript
interface GameHostProps {
  locale: string;
  difficulty?: 'easy' | 'normal' | 'hard';
  onProgress?: (progress: GameProgress) => void;
  onComplete?: (result: GameResult) => void;
}

interface GameLifecycle {
  mount: () => void;
  pause: () => void;
  resume: () => void;
  destroy: () => void;
}
```

Статус: `[TBD]` — реализовать при создании orchestrator-repo.
