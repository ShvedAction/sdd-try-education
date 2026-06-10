import type { DirectionQueues } from '../../types';

export interface ControlMapProps {
  queues: DirectionQueues;
  inputBlocked?: boolean;
}

function QueueCell({ letter }: { letter: string }) {
  return (
    <span className="flex min-h-touch min-w-touch items-center justify-center rounded-lg border-2 border-slate-300 bg-white text-xl font-bold">
      {letter}
    </span>
  );
}

export function ControlMap({ queues, inputBlocked = false }: ControlMapProps) {
  return (
    <div
      className={`grid grid-cols-3 grid-rows-3 gap-2 ${inputBlocked ? 'opacity-50' : ''}`}
      data-testid="control-map"
      aria-label="Карта управления"
    >
      <div />
      <div className="flex flex-col items-center gap-1">
        {queues.up.map((letter, i) => (
          <QueueCell key={`up-${i}`} letter={letter} />
        ))}
      </div>
      <div />
      <div className="flex flex-row items-center justify-end gap-1">
        {[...queues.left].reverse().map((letter, i) => (
          <QueueCell key={`left-${i}`} letter={letter} />
        ))}
      </div>
      <div className="flex items-center justify-center">
        <span className="flex min-h-touch min-w-touch items-center justify-center rounded-full border-2 border-blue-500 text-xl font-bold">
          ✕
        </span>
      </div>
      <div className="flex flex-row items-center gap-1">
        {queues.right.map((letter, i) => (
          <QueueCell key={`right-${i}`} letter={letter} />
        ))}
      </div>
      <div />
      <div className="flex flex-col items-center gap-1">
        {queues.down.map((letter, i) => (
          <QueueCell key={`down-${i}`} letter={letter} />
        ))}
      </div>
      <div />
    </div>
  );
}
