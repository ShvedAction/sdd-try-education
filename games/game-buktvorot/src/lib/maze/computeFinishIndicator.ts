import type { Position } from '../../types';
import {
  isPointInViewport,
  worldToScreen,
  type CameraOffset,
  type ViewportSize,
} from './computeCameraOffset';

export interface FinishIndicatorState {
  visible: boolean;
  x: number;
  y: number;
  rotationDeg: number;
  ariaLabel: string;
}

function octantLabel(dx: number, dy: number): string {
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  if (angle >= -22.5 && angle < 22.5) return 'справа';
  if (angle >= 22.5 && angle < 67.5) return 'справа внизу';
  if (angle >= 67.5 && angle < 112.5) return 'внизу';
  if (angle >= 112.5 && angle < 157.5) return 'слева внизу';
  if (angle >= 157.5 || angle < -157.5) return 'слева';
  if (angle >= -157.5 && angle < -112.5) return 'слева вверху';
  if (angle >= -112.5 && angle < -67.5) return 'вверху';
  return 'справа вверху';
}

export function computeFinishIndicator(
  viewport: ViewportSize,
  player: Position,
  finish: Position,
  _gridCols: number,
  _gridRows: number,
  cellSizePx: number,
  camera: CameraOffset,
  edgeMarginPx: number,
): FinishIndicatorState {
  const hidden: FinishIndicatorState = {
    visible: false,
    x: 0,
    y: 0,
    rotationDeg: 0,
    ariaLabel: '',
  };

  if (viewport.width <= 0 || viewport.height <= 0) return hidden;

  const finishScreen = worldToScreen(finish, cellSizePx, camera);
  if (isPointInViewport(finishScreen.x, finishScreen.y, viewport, cellSizePx * 0.25)) {
    return hidden;
  }

  const playerScreen = worldToScreen(player, cellSizePx, camera);
  const cx = viewport.width / 2;
  const cy = viewport.height / 2;
  const dx = finishScreen.x - cx;
  const dy = finishScreen.y - cy;

  if (dx === 0 && dy === 0) return hidden;

  const halfW = Math.max(0, viewport.width / 2 - edgeMarginPx);
  const halfH = Math.max(0, viewport.height / 2 - edgeMarginPx);
  const scaleX = dx !== 0 ? halfW / Math.abs(dx) : Number.POSITIVE_INFINITY;
  const scaleY = dy !== 0 ? halfH / Math.abs(dy) : Number.POSITIVE_INFINITY;
  const scale = Math.min(scaleX, scaleY);

  const rotationDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
  const label = octantLabel(finishScreen.x - playerScreen.x, finishScreen.y - playerScreen.y);

  return {
    visible: true,
    x: cx + dx * scale,
    y: cy + dy * scale,
    rotationDeg,
    ariaLabel: `Финиш ${label}`,
  };
}

export function getWorldSize(gridCols: number, gridRows: number, cellSizePx: number) {
  return {
    width: gridCols * cellSizePx,
    height: gridRows * cellSizePx,
  };
}
