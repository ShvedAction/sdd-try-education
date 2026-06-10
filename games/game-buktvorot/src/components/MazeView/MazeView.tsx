import type { MazeGrid } from '../../lib/maze/types';
import type { Direction, DirectionQueues, Position } from '../../types';
import { CORE_LOOP_FINISH } from '../../lib/maze/fixtures/coreLoopMaze';
import { DirectionHints } from '../DirectionHints/DirectionHints';
import styles from './MazeView.module.css';

export interface MazeViewProps {
  grid: MazeGrid;
  position: Position;
  hints: DirectionQueues;
  finishPosition?: Position;
  bumpDirection?: Direction | null;
}

const BUMP_CLASS: Record<Direction, string> = {
  up: styles.bumpUp,
  down: styles.bumpDown,
  left: styles.bumpLeft,
  right: styles.bumpRight,
};

export function MazeView({
  grid,
  position,
  hints,
  finishPosition = CORE_LOOP_FINISH,
  bumpDirection = null,
}: MazeViewProps) {
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;
  const bumpClass = bumpDirection ? BUMP_CLASS[bumpDirection] : '';

  return (
    <div className={styles.wrapper} data-testid="maze-view">
      <div
        className={styles.grid}
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {grid.map((row, y) =>
          row.map((cell, x) => {
            const isFinish = finishPosition.x === x && finishPosition.y === y;
            return (
              <div
                key={`${x}-${y}`}
                className={cell === 'wall' ? styles.cellWall : styles.cellFloor}
              >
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
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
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
                  <div className={`${styles.player} ${bumpClass}`}>
                    <div className={styles.playerMark}>
                      ✕
                      <DirectionHints hints={hints} />
                    </div>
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
