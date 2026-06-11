import { CORE_LOOP_MAZE } from '../../lib/maze/fixtures/coreLoopMaze';
import type { GameContextValue } from '../../types';
import { ControlMap } from '../ControlMap/ControlMap';
import { LevelCompletePanel } from '../LevelCompletePanel/LevelCompletePanel';
import { LivesIndicator } from '../LivesIndicator/LivesIndicator';
import { MazeView } from '../MazeView/MazeView';

export interface GameScreenViewProps extends GameContextValue {
  onStart?: () => void;
  onRetry?: () => void;
  onNextLevel?: () => void;
}

export function GameScreenView({
  status,
  level,
  lives,
  queues,
  hints,
  position,
  bumpDirection,
  message,
  onStart,
  onRetry,
  onNextLevel,
}: GameScreenViewProps) {
  return (
    <div className="mx-auto flex max-w-lg flex-col gap-6 p-4">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Букворот</h1>
          <p className="text-sm text-slate-500">Уровень {level}</p>
        </div>
        <LivesIndicator lives={lives} />
      </header>

      <MazeView
        grid={CORE_LOOP_MAZE}
        position={position}
        hints={hints}
        bumpDirection={bumpDirection}
      />

      {status === 'won' && onNextLevel ? (
        <LevelCompletePanel
          level={level}
          lives={lives}
          message={message}
          onNextLevel={onNextLevel}
        />
      ) : (
        <p className="text-center text-lg text-slate-600" role="status">
          {message}
        </p>
      )}

      {status !== 'won' && (
        <ControlMap queues={queues} inputBlocked={status === 'inputBlocked'} />
      )}

      <div className="flex justify-center gap-4">
        {status === 'idle' && onStart && (
          <button
            type="button"
            onClick={onStart}
            className="min-h-touch min-w-touch rounded-xl bg-blue-500 px-6 py-3 text-lg font-semibold text-white"
          >
            Старт
          </button>
        )}
        {status === 'lost' && onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="min-h-touch min-w-touch rounded-xl bg-emerald-500 px-6 py-3 text-lg font-semibold text-white"
          >
            Попробовать снова
          </button>
        )}
      </div>
    </div>
  );
}
