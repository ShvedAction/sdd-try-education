# Architecture: Букворот

## Layers

```
┌─────────────────────────────────────┐
│  React UI (MazeView, ControlMap…)   │  ← stories, thin components
├─────────────────────────────────────┤
│  GameProvider (useMachine once)     │  ← context, no logic
├─────────────────────────────────────┤
│  gameMachine (XState v5)            │  ← transitions, guards
├─────────────────────────────────────┤
│  Pure: maze, queues, collision      │  ← unit tested
└─────────────────────────────────────┘
```

## Modules

| Path | Responsibility |
|------|----------------|
| `src/machines/gameMachine.ts` | States: playing, inputBlocked, won, lost |
| `src/lib/maze/generateMaze.ts` | Procedural maze from seed |
| `src/lib/maze/collision.ts` | canMove, isWall |
| `src/lib/queues/shiftQueue.ts` | Consume head, advance queue |
| `src/lib/keyboard/mapKeyToChar.ts` | ЙЦУКЕН key → char |
| `src/components/MazeView/` | Grid, player, hints, finish |
| `src/components/ControlMap/` | Four direction queues UI |
| `src/context/GameContext.tsx` | Provider + `useGame()` |
| `src/Game.tsx` | Root export for orchestrator |

## Events (machine input)

```typescript
type GameEvent =
  | { type: 'KEY_PRESSED'; char: string }
  | { type: 'RETRY' }
  | { type: 'NEXT_LEVEL' };
```

## Data flow

1. `KEY_PRESSED` → match against 4 queue heads
2. Match + no wall → `move` + `shiftQueue` for that direction
3. Match + wall → `bump` (no life)
4. No match → `wrongKey` → decrement life, `inputBlocked` 1s
5. On finish cell → `won`

## Procedural maze

- Algorithm: `[ASSUMED]` recursive backtracker or similar on odd grid
- Post-check: BFS start→finish must exist
- Size MVP: `[ASSUMED]` 11×11 или 15×15

## Export

```typescript
export { Game } from './Game';
export type { GameProps, GameProgress } from './types';
```

## Related ADRs

- [0001-tech-stack.md](../adr/0001-tech-stack.md)
- [0002-game-state-machine.md](../adr/0002-game-state-machine.md)
- [0003-procedural-maze-mvp.md](../adr/0003-procedural-maze-mvp.md)
- [0004-testing-strategy.md](../adr/0004-testing-strategy.md)
