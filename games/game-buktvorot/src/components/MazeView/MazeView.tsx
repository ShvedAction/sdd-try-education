import type { DirectionQueues } from '../../types';

export interface MazeViewProps {
  hints: DirectionQueues;
  bumpDirection?: 'up' | 'down' | 'left' | 'right' | null;
}

const HINT_POSITION: Record<keyof DirectionQueues, string> = {
  up: '-top-8 left-1/2 -translate-x-1/2',
  down: '-bottom-8 left-1/2 -translate-x-1/2',
  left: '-left-8 top-1/2 -translate-y-1/2',
  right: '-right-8 top-1/2 -translate-y-1/2',
};

export function MazeView({ hints, bumpDirection = null }: MazeViewProps) {
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-md rounded-xl border-4 border-maze-wall bg-maze-floor p-4"
      data-testid="maze-view"
    >
      <div className="absolute right-4 top-4 text-3xl text-maze-finish" aria-label="Финиш">
        ★
      </div>

      <div
        className={`absolute left-8 top-8 transition-transform ${bumpDirection === 'up' ? '-translate-y-1' : ''} ${bumpDirection === 'down' ? 'translate-y-1' : ''} ${bumpDirection === 'left' ? '-translate-x-1' : ''} ${bumpDirection === 'right' ? 'translate-x-1' : ''}`}
      >
        <div className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-maze-player bg-blue-100 text-xl font-bold">
          ✕
          {(Object.keys(hints) as (keyof DirectionQueues)[]).map((dir) => (
            <span
              key={dir}
              className={`absolute text-sm font-bold text-slate-700 ${HINT_POSITION[dir]}`}
            >
              {hints[dir][0]}
            </span>
          ))}
        </div>
      </div>

      <p className="absolute bottom-2 left-2 text-sm text-slate-500">
        Scaffold: лабиринт появится в spec procedural-maze
      </p>
    </div>
  );
}
