import { useMemo, type CSSProperties } from 'react';
import { assertLabelingInvariant } from '../../lib/cells/assertLabelingInvariant';
import { getUnlockedLetters } from '../../lib/curriculum/getUnlockedLetters';
import { generateLevel } from '../../lib/level/generateLevel';
import { analyzePathWords } from '../../lib/level/pathWordsDebug';
import { playgroundCellSizePx } from '../../lib/maze/playgroundFit';
import { MazeView } from '../MazeView/MazeView';
import { MazeViewport } from '../MazeViewport/MazeViewport';
import styles from './PathWordsPlayground.module.css';

export type PathWordsViewMode = 'fit' | 'scroll' | 'viewport';

export interface PathWordsPlaygroundProps {
  level?: number;
  seed?: number;
  /** fit = весь лабиринт в кадре; scroll = 52px + прокрутка; viewport = как в игре */
  viewMode?: PathWordsViewMode;
}

export function PathWordsPlayground({
  level = 1,
  seed = 42,
  viewMode = 'fit',
}: PathWordsPlaygroundProps) {
  const { result, error, debug, invOk, unlocked } = useMemo(() => {
    try {
      const generated = generateLevel(level, seed);
      return {
        result: generated,
        error: null as string | null,
        debug: analyzePathWords(generated),
        invOk: assertLabelingInvariant(generated.grid, generated.cellLabels),
        unlocked: getUnlockedLetters(level),
      };
    } catch (e) {
      return {
        result: null,
        error: e instanceof Error ? e.message : 'generateLevel failed',
        debug: null,
        invOk: false,
        unlocked: getUnlockedLetters(level),
      };
    }
  }, [level, seed]);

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

  const viewHint =
    viewMode === 'fit'
      ? 'Весь лабиринт в кадре (уменьшенные клетки).'
      : viewMode === 'scroll'
        ? 'Полный размер клеток — прокрути, если не влезает.'
        : 'Viewport как в игре: видна только окрестность старта (без pan).';

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <h2 className={styles.title}>Path words — level {level}, seed {seed}</h2>
        <p className={styles.hint}>
          Жёлтые клетки — вшитые морфемы/слова на кратчайшем пути. Серые — остальной путь. {viewHint}
        </p>
      </header>

      {error && <div className={styles.error}>{error}</div>}

      {result && debug && (
        <>
          <section className={styles.metrics}>
            <div>Сетка: {result.grid[0]?.length}×{result.grid.length}</div>
            <div>Кратчайший путь: {result.shortestPath} шагов ({debug.pathLength} клеток)</div>
            <div>План сегментов: {debug.hasPlan ? 'да' : 'нет (fallback)'}</div>
            <div>INV-013: {invOk ? 'OK' : 'FAIL'}</div>
            <div>Пул букв: {unlocked.map((c) => (c === ' ' ? '␠' : c)).join(' ')}</div>
            <div>Режим: {viewMode}</div>
          </section>

          <section className={styles.pathBlock}>
            <h3 className={styles.subtitle}>Буквы по кратчайшему пути</h3>
            <p className={styles.pathString}>{debug.pathStringSpaced}</p>
            <p className={styles.pathNote}>
              ␠ = пробел на клетке. Между жёлтыми группами должен быть пробел, если в плане 2+ сегмента.
            </p>
          </section>

          {debug.segments.length > 0 && (
            <section className={styles.segments}>
              <h3 className={styles.subtitle}>Сегменты (из лексикона)</h3>
              <ul>
                {debug.segments.map((seg) => (
                  <li key={`${seg.startIndex}-${seg.text}`}>
                    <strong>{seg.text}</strong>
                    <span className={styles.muted}> — {seg.tier}, клетка пути #{seg.startIndex}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div
            className={
              viewMode === 'viewport' ? styles.mazeViewportWrap : styles.mazeWrap
            }
            style={mazeStyle}
          >
            {viewMode === 'viewport' ? (
              <MazeViewport
                grid={result.grid}
                position={result.start}
                finishPosition={result.finish}
                cellLabels={result.cellLabels}
                pathCellKeys={debug.pathCellKeys}
                segmentCellKeys={debug.segmentCellKeys}
              />
            ) : (
              <MazeView
                grid={result.grid}
                position={result.start}
                finishPosition={result.finish}
                cellLabels={result.cellLabels}
                pathCellKeys={debug.pathCellKeys}
                segmentCellKeys={debug.segmentCellKeys}
              />
            )}
          </div>
        </>
      )}
    </div>
  );
}
