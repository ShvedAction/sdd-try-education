import type { MazeGrid } from '../../lib/maze/types';
import { SPACE_CHAR } from '../../lib/curriculum/curriculumOrder';
import { toCellKey } from '../../lib/cells/cellKey';
import type { Position } from '../../types';
import { CORE_LOOP_FINISH } from '../../lib/maze/fixtures/coreLoopMaze';
import { SpaceGlyph } from '../SpaceGlyph/SpaceGlyph';
import styles from './MazeView.module.css';

export interface MazeViewProps {
  grid: MazeGrid;
  position: Position;
  cellLabels: ReadonlyMap<string, string>;
  finishPosition?: Position;
  neighborHighlightChars?: string[];
}

export function MazeView({
  grid,
  position,
  cellLabels,
  finishPosition = CORE_LOOP_FINISH,
  neighborHighlightChars = [],
}: MazeViewProps) {
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;
  const highlightSet = new Set(neighborHighlightChars);

  return (
    <div className={styles.root} data-testid="maze-view">
      <div
        className={styles.grid}
        style={{ gridTemplateColumns: `repeat(${cols}, var(--maze-cell-size, 52px))` }}
      >
        {grid.map((row, y) =>
          row.map((cell, x) => {
            const isFinish = finishPosition.x === x && finishPosition.y === y;
            const label = cell === 'floor' ? cellLabels.get(toCellKey({ x, y })) : undefined;
            const isNeighborHighlight = label !== undefined && highlightSet.has(label);

            return (
              <div
                key={`${x}-${y}`}
                className={cell === 'wall' ? styles.cellWall : styles.cellFloor}
              >
                {label !== undefined && (
                  <span
                    className={`${styles.letter} ${isNeighborHighlight ? styles.letterHighlight : ''}`}
                  >
                    {label === SPACE_CHAR ? (
                      <SpaceGlyph highlighted={isNeighborHighlight} />
                    ) : (
                      label
                    )}
                  </span>
                )}
                {isFinish && (
                  <span className={styles.finish} aria-label="Финиш">
                    ★
                  </span>
                )}
              </div>
            );
          }),
        )}
      </div>

      <div
        className={styles.overlay}
        style={{
          gridTemplateColumns: `repeat(${cols}, var(--maze-cell-size, 52px))`,
          gridTemplateRows: `repeat(${rows}, var(--maze-cell-size, 52px))`,
        }}
      >
        {grid.map((row, y) =>
          row.map((_, x) => {
            const isPlayer = position.x === x && position.y === y;
            return (
              <div
                key={`overlay-${x}-${y}`}
                className={styles.overlayCell}
                style={{ gridColumn: x + 1, gridRow: y + 1 }}
              >
                {isPlayer && (
                  <div className={styles.player}>
                    <div className={styles.playerMark}>✕</div>
                  </div>
                )}
              </div>
            );
          }),
        )}
      </div>
    </div>
  );
}
