# Plan: 010-viewport-camera

**Spec:** [spec.md](./spec.md)  
**Дата:** 2026-06-12  
**Статус:** draft

## Approach

1. **`mazeLevelConfig.ts`** — единый конфиг (grid size, cell px, viewport caps); defaults в коде, легко менять для плейтеста.
2. **`getMazeGridSize(level)`** — читает из конфига (формула или lookup table).
3. **`MazeViewport`** + pure `computeCameraOffset` / `computeFinishIndicator`.
4. Refactor **`MazeView`** — world size = `cols * cellPx`, letters fixed rem.

## Config shape (draft)

```typescript
export const mazeLevelConfig = {
  gridSize: {
    base: 15,
    perLevel: 2,
    cap: 27,
  },
  cellSizePx: 52,
  letterSizeRem: 1.25,
  viewport: { maxWidthRem: 28, maxHeightVh: 55 },
  camera: { playerCenterPaddingRatio: 0.2 },
} as const;
```

## Phases

```
mazeLevelConfig + getMazeGridSize → generateLevel tests
  → computeCameraOffset / FinishIndicator pure
  → MazeViewport + MazeView CSS
  → FinishEdgeIndicator
  → GameScreenView wire-up
  → stories
```

## Verification

`npm run test && npm run storybook` — Level1Overflow, FinishOffScreen.
