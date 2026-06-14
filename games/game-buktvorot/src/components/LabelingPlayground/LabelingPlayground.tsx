import { useMemo, type CSSProperties } from 'react';
import { assertLabelingInvariant } from '../../lib/cells/assertLabelingInvariant';
import { generateLevel } from '../../lib/level/generateLevel';
import { playgroundCellSizePx } from '../../lib/maze/playgroundFit';
import { MazeView } from '../MazeView/MazeView';
import { MazeViewport } from '../MazeViewport/MazeViewport';
import { cellHighlightProps } from '../../storybook/cellLettersStoryHelpers';
import styles from './LabelingPlayground.module.css';

export type LabelingViewMode = 'fit' | 'scroll' | 'viewport';

export interface LabelingPlaygroundProps {
  seed?: number;
  level?: number;
  viewMode?: LabelingViewMode;
}

export function LabelingPlayground({
  seed = 42,
  level = 1,
  viewMode = 'fit',
}: LabelingPlaygroundProps) {
  const { result, error } = useMemo(() => {
    try {
      return { result: generateLevel(level, seed), error: null as string | null };
    } catch (e) {
      return {
        result: null,
        error: e instanceof Error ? e.message : 'generateLevel failed',
      };
    }
  }, [seed, level]);

  const invOk = result ? assertLabelingInvariant(result.grid, result.cellLabels) : false;
  const highlights = result
    ? cellHighlightProps(result.grid, result.start, result.cellLabels)
    : null;

  const mazeStyle = useMemo((): CSSProperties | undefined => {
    if (!result || viewMode !== 'fit') return undefined;
    const cols = result.grid[0]?.length ?? 1;
    const rows = result.grid.length;
    const cellPx = playgroundCellSizePx(cols, rows);
    return {
      '--maze-cell-size': `${cellPx}px`,
      '--maze-letter-size': `${Math.max(0.65, cellPx / 52) * 1.25}rem`,
    } as CSSProperties;
  }, [result, viewMode]);

  return (
    <div className={styles.root}>
      <div className={styles.controls}>
        <p className={styles.viewNote}>
          Режим <strong>{viewMode}</strong> — меняется в Controls Storybook. fit = весь лабиринт.
        </p>
      </div>
      {result && highlights && (
        <div className={styles.metrics}>
          <div>Клеток с буквами: {result.cellLabels.size}</div>
          <div>INV-013: {invOk ? 'OK' : 'FAIL'}</div>
          <div>Кратчайший путь: {result.shortestPath}</div>
        </div>
      )}
      {error && <div className={styles.error}>{error}</div>}
      {result && highlights && (
        <div style={mazeStyle}>
          {viewMode === 'viewport' ? (
            <MazeViewport
              grid={result.grid}
              position={result.start}
              finishPosition={result.finish}
              {...highlights}
            />
          ) : (
            <MazeView
              grid={result.grid}
              position={result.start}
              finishPosition={result.finish}
              {...highlights}
            />
          )}
        </div>
      )}
    </div>
  );
}
