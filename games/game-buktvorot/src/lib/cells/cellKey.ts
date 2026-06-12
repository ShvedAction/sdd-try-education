import type { Position } from '../../types';

export function toCellKey(position: Position): string {
  return `${position.x},${position.y}`;
}

export function fromCellKey(key: string): Position {
  const [x, y] = key.split(',').map(Number);
  return { x: x!, y: y! };
}
