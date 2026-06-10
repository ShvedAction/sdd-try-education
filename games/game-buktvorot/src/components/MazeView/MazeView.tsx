import type { MazeGrid } from '../../lib/maze/types';
import type { Direction, DirectionQueues, Position } from '../../types';
import { CORE_LOOP_FINISH } from '../../lib/maze/fixtures/coreLoopMaze';

export interface MazeViewProps {
  grid: MazeGrid;
  position: Position;
  hints: DirectionQueues;
  finishPosition?: Position;
  bumpDirection?: Direction | null;
}

const HINT_POSITION: Record<keyof DirectionQueues, string> = {
  up: '-top-8 left-1/2 -translate-x-1/2',
  down: '-bottom-8 left-1/2 -translate-x-1/2',
  left: '-left-8 top-1/2 -translate-y-1/2',
  right: '-right-8 top-1/2 -translate-y-1/2',
};

export function MazeView({
  grid,
  position,
  hints,
  finishPosition = CORE_LOOP_FINISH,
  bumpDirection = null,
}: MazeViewProps) {
  const cols = grid[0]?.length ?? 0;

  return (
    <div
      className="relative mx-auto w-full max-w-md rounded-xl border-4 border-maze-wall bg-maze-floor p-2"
      data-testid="maze-view"
    >
      <div
        className="grid gap-0.5"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {grid.map((row, y) =>
          row.map((cell, x) => {
            const isPlayer = position.x === x && position.y === y;
            const isFinish = finishPosition.x === x && finishPosition.y === y;

            return (
              <div
                key={`${x}-${y}`}
                className={`relative aspect-square ${
                  cell === 'wall' ? 'bg-maze-wall' : 'bg-white'
                }`}
              >
                {isFinish && (
                  <span
                    className="absolute inset-0 flex items-center justify-center text-2xl text-maze-finish"
                    aria-label="Финиш"
                  >
                    ★
                  </span>
                )}
                {isPlayer && (
                  <div
                    className={`absolute inset-0.5 flex items-center justify-center transition-transform ${
                      bumpDirection === 'up'
                        ? '-translate-y-1'
                        : bumpDirection === 'down'
                          ? 'translate-y-1'
                          : bumpDirection === 'left'
                            ? '-translate-x-1'
                            : bumpDirection === 'right'
                              ? 'translate-x-1'
                              : ''
                    }`}
                  >
                    <div className="relative flex h-full w-full items-center justify-center rounded-full border-2 border-maze-player bg-blue-100 text-lg font-bold">
                      ✕
                      {(Object.keys(hints) as (keyof DirectionQueues)[]).map((dir) => (
                        <span
                          key={dir}
                          className={`absolute text-xs font-bold text-slate-700 ${HINT_POSITION[dir]}`}
                        >
                          {hints[dir][0]}
                        </span>
                      ))}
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
