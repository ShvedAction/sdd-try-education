import type { Position } from '../../types';

export interface ViewportSize {
  width: number;
  height: number;
}

export interface CameraOffset {
  x: number;
  y: number;
}

export function computeCameraOffset(
  viewport: ViewportSize,
  player: Position,
  gridCols: number,
  gridRows: number,
  cellSizePx: number,
): CameraOffset {
  const worldW = gridCols * cellSizePx;
  const worldH = gridRows * cellSizePx;
  const playerCx = player.x * cellSizePx + cellSizePx / 2;
  const playerCy = player.y * cellSizePx + cellSizePx / 2;

  let offsetX = viewport.width / 2 - playerCx;
  let offsetY = viewport.height / 2 - playerCy;

  if (worldW > viewport.width) {
    offsetX = Math.min(0, Math.max(viewport.width - worldW, offsetX));
  } else {
    offsetX = (viewport.width - worldW) / 2;
  }

  if (worldH > viewport.height) {
    offsetY = Math.min(0, Math.max(viewport.height - worldH, offsetY));
  } else {
    offsetY = (viewport.height - worldH) / 2;
  }

  return { x: offsetX, y: offsetY };
}

export function cellCenterPx(position: Position, cellSizePx: number): { x: number; y: number } {
  return {
    x: position.x * cellSizePx + cellSizePx / 2,
    y: position.y * cellSizePx + cellSizePx / 2,
  };
}

export function worldToScreen(
  position: Position,
  cellSizePx: number,
  camera: CameraOffset,
): { x: number; y: number } {
  const center = cellCenterPx(position, cellSizePx);
  return { x: center.x + camera.x, y: center.y + camera.y };
}

export function isPointInViewport(
  x: number,
  y: number,
  viewport: ViewportSize,
  padding = 0,
): boolean {
  return (
    x >= padding &&
    y >= padding &&
    x <= viewport.width - padding &&
    y <= viewport.height - padding
  );
}
