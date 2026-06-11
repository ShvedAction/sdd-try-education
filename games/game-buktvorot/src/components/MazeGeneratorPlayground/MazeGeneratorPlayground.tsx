import { useCallback, useEffect, useMemo, useState } from 'react';
import { deriveLevelSeed } from '../../lib/maze/deriveLevelSeed';
import { generateMaze } from '../../lib/maze/generateMaze';
import { getMinPathLength } from '../../lib/maze/getMinPathLength';
import type { GeneratedMaze } from '../../lib/maze/types';
import { INITIAL_QUEUES } from '../../lib/maze/fixtures/coreLoopQueues';
import { MazeView } from '../MazeView/MazeView';
import styles from './MazeGeneratorPlayground.module.css';

export interface MazeGeneratorPlaygroundProps {
  initialSeed?: number;
  initialSize?: number;
  initialLevel?: number;
  initialMinPath?: number;
}

export function MazeGeneratorPlayground({
  initialSeed = 12345,
  initialSize = 15,
  initialLevel = 1,
  initialMinPath,
}: MazeGeneratorPlaygroundProps) {
  const [seed, setSeed] = useState(initialSeed);
  const [size, setSize] = useState(initialSize);
  const [level, setLevel] = useState(initialLevel);
  const [minPath, setMinPath] = useState(initialMinPath ?? getMinPathLength(initialLevel));
  const [useLevelSeed, setUseLevelSeed] = useState(true);
  const [result, setResult] = useState<GeneratedMaze | null>(null);
  const [error, setError] = useState<string | null>(null);

  const effectiveSeed = useMemo(
    () => (useLevelSeed ? deriveLevelSeed(seed, level) : seed),
    [useLevelSeed, seed, level],
  );

  const regenerate = useCallback(() => {
    try {
      setError(null);
      const maze = generateMaze(effectiveSeed, { size, minPathLength: minPath });
      setResult(maze);
    } catch (e) {
      setResult(null);
      setError(e instanceof Error ? e.message : 'Ошибка генерации');
    }
  }, [effectiveSeed, size, minPath]);

  useEffect(() => {
    regenerate();
  }, [regenerate]);

  return (
    <div className={styles.root}>
      <h2 className="text-xl font-bold text-slate-800">Генератор лабиринта</h2>
      <p className="text-sm text-slate-500">
        Изолированная песочница — без gameMachine. Подбор seed, размера и min path.
      </p>

      <div className={styles.controls}>
        <label className={styles.field}>
          <span className={styles.label}>Session seed</span>
          <input
            className={styles.input}
            type="number"
            value={seed}
            onChange={(e) => setSeed(Number(e.target.value))}
          />
        </label>
        <label className={styles.field}>
          <span className={styles.label}>Уровень</span>
          <input
            className={styles.input}
            type="number"
            min={1}
            value={level}
            onChange={(e) => {
              const lv = Number(e.target.value);
              setLevel(lv);
              if (initialMinPath === undefined) setMinPath(getMinPathLength(lv));
            }}
          />
        </label>
        <label className={styles.field}>
          <span className={styles.label}>Размер сетки</span>
          <input
            className={styles.input}
            type="number"
            min={7}
            step={2}
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
          />
        </label>
        <label className={styles.field}>
          <span className={styles.label}>Min path length</span>
          <input
            className={styles.input}
            type="number"
            min={1}
            value={minPath}
            onChange={(e) => setMinPath(Number(e.target.value))}
          />
        </label>
        <label className={`${styles.field} flex flex-row items-center gap-2`}>
          <input
            type="checkbox"
            checked={useLevelSeed}
            onChange={(e) => setUseLevelSeed(e.target.checked)}
          />
          <span className={styles.label}>deriveLevelSeed(session, level)</span>
        </label>
        <button type="button" className={styles.button} onClick={regenerate}>
          Сгенерировать
        </button>
      </div>

      <div className={styles.stats}>
        <div>Effective seed: {effectiveSeed}</div>
        {result && (
          <>
            <div>
              Старт ({result.start.x}, {result.start.y}) → финиш ({result.finish.x},{' '}
              {result.finish.y})
            </div>
            <div>Кратчайший путь: {result.shortestPath} (мин. {minPath})</div>
          </>
        )}
        {error && <div className={styles.error}>{error}</div>}
      </div>

      {result && (
        <MazeView
          grid={result.grid}
          position={result.start}
          hints={INITIAL_QUEUES}
          finishPosition={result.finish}
        />
      )}
    </div>
  );
}
