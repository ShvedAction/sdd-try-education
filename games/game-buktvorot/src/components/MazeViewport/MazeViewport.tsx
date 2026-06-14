import { useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import type { MazeGrid } from '../../lib/maze/types';
import { computeCameraOffset } from '../../lib/maze/computeCameraOffset';
import { computeFinishIndicator } from '../../lib/maze/computeFinishIndicator';
import { mazeLevelConfig } from '../../lib/maze/mazeLevelConfig';
import type { Position } from '../../types';
import { FinishEdgeIndicator } from '../FinishEdgeIndicator/FinishEdgeIndicator';
import { MazeView } from '../MazeView/MazeView';
import styles from './MazeViewport.module.css';

export interface MazeViewportProps {
  grid: MazeGrid;
  position: Position;
  cellLabels: ReadonlyMap<string, string>;
  finishPosition: Position;
  neighborHighlightChars?: string[];
  pathCellKeys?: ReadonlySet<string>;
  segmentCellKeys?: ReadonlySet<string>;
}

export function MazeViewport({
  grid,
  position,
  cellLabels,
  finishPosition,
  neighborHighlightChars = [],
  pathCellKeys,
  segmentCellKeys,
}: MazeViewportProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [viewportSize, setViewportSize] = useState({ width: 0, height: 0 });

  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;
  const cellSizePx = mazeLevelConfig.cellSizePx;

  useLayoutEffect(() => {
    const node = viewportRef.current;
    if (!node) return;

    const update = () => {
      setViewportSize({ width: node.clientWidth, height: node.clientHeight });
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const camera = useMemo(
    () => computeCameraOffset(viewportSize, position, cols, rows, cellSizePx),
    [viewportSize, position, cols, rows, cellSizePx],
  );

  const finishIndicator = useMemo(
    () =>
      computeFinishIndicator(
        viewportSize,
        position,
        finishPosition,
        cols,
        rows,
        cellSizePx,
        camera,
        mazeLevelConfig.finishIndicator.edgeMarginPx,
      ),
    [viewportSize, position, finishPosition, cols, rows, cellSizePx, camera],
  );

  const cssVars = {
    '--maze-cell-size': `${cellSizePx}px`,
    '--maze-letter-size': `${mazeLevelConfig.letterSizeRem}rem`,
    '--maze-viewport-max-width': `${mazeLevelConfig.viewport.maxWidthRem}rem`,
    '--maze-viewport-max-height-vh': `${mazeLevelConfig.viewport.maxHeightVh}vh`,
    '--maze-viewport-max-height-rem': `${mazeLevelConfig.viewport.maxHeightRem}rem`,
  } as CSSProperties;

  return (
    <div
      ref={viewportRef}
      className={styles.viewport}
      style={cssVars}
      data-testid="maze-viewport"
    >
      <div
        className={styles.world}
        style={{ transform: `translate(${camera.x}px, ${camera.y}px)` }}
      >
        <MazeView
          grid={grid}
          position={position}
          cellLabels={cellLabels}
          finishPosition={finishPosition}
          neighborHighlightChars={neighborHighlightChars}
          pathCellKeys={pathCellKeys}
          segmentCellKeys={segmentCellKeys}
        />
      </div>
      {finishIndicator.visible && (
        <FinishEdgeIndicator
          x={finishIndicator.x}
          y={finishIndicator.y}
          rotationDeg={finishIndicator.rotationDeg}
          ariaLabel={finishIndicator.ariaLabel}
        />
      )}
    </div>
  );
}
