import { useGame } from '../../context/GameContext';
import { ControlMap } from '../ControlMap/ControlMap';
import { LivesIndicator } from '../LivesIndicator/LivesIndicator';
import { MazeView } from '../MazeView/MazeView';

export function GameScreen() {
  const { status, lives, queues, hints, message, sendStart, sendRetry } = useGame();

  return (
    <div className="mx-auto flex max-w-lg flex-col gap-6 p-4">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">Букворот</h1>
        <LivesIndicator lives={lives} />
      </header>

      <MazeView hints={hints} />

      <p className="text-center text-lg text-slate-600" role="status">
        {message}
      </p>

      <ControlMap queues={queues} inputBlocked={status === 'inputBlocked'} />

      <div className="flex justify-center gap-4">
        {status === 'idle' && (
          <button
            type="button"
            onClick={sendStart}
            className="min-h-touch min-w-touch rounded-xl bg-blue-500 px-6 py-3 text-lg font-semibold text-white"
          >
            Старт
          </button>
        )}
        {status === 'lost' && (
          <button
            type="button"
            onClick={sendRetry}
            className="min-h-touch min-w-touch rounded-xl bg-emerald-500 px-6 py-3 text-lg font-semibold text-white"
          >
            Попробовать снова
          </button>
        )}
      </div>
    </div>
  );
}
