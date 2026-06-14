/** Smaller cells so the whole maze fits in Storybook without viewport crop. */
export function playgroundCellSizePx(
  cols: number,
  rows: number,
  maxCanvasPx = 680,
): number {
  const maxDim = Math.max(cols, rows, 1);
  return Math.max(18, Math.min(52, Math.floor(maxCanvasPx / maxDim)));
}
