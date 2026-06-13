import { useMemo, useState } from 'react';
import { assertLabelingInvariant } from '../../lib/cells/assertLabelingInvariant';
import { generateLevel } from '../../lib/level/generateLevel';
import { MazeViewport } from '../MazeViewport/MazeViewport';
import { cellHighlightProps } from '../../storybook/cellLettersStoryHelpers';
import styles from './LabelingPlayground.module.css';

export function LabelingPlayground() {
  const [seed, setSeed] = useState(42);
  const [level, setLevel] = useState(1);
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

  return (
    <div className={styles.root}>
      <div className={styles.controls}>
        <label>
          Seed
          <input
            type="number"
            value={seed}
            onChange={(e) => setSeed(Number(e.target.value))}
          />
        </label>
        <label>
          Level
          <input
            type="number"
            min={1}
            value={level}
            onChange={(e) => setLevel(Number(e.target.value))}
          />
        </label>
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
        <MazeViewport
          grid={result.grid}
          position={result.start}
          finishPosition={result.finish}
          {...highlights}
        />
      )}
    </div>
  );
}
