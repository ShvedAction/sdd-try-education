export const mazeLevelConfig = {
  gridSize: {
    base: 15,
    perLevel: 2,
    cap: 27,
  },
  cellSizePx: 52,
  letterSizeRem: 1.25,
  viewport: {
    maxWidthRem: 28,
    maxHeightVh: 55,
    maxHeightRem: 22,
  },
  camera: {
    transitionMs: 150,
  },
  finishIndicator: {
    edgeMarginPx: 14,
  },
} as const;

export type MazeLevelConfig = typeof mazeLevelConfig;
