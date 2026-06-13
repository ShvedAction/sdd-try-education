import { MAX_LIVES } from '../../lib/game/livesConfig';

export interface LivesIndicatorProps {
  lives: number;
  maxLives?: number;
}

export function LivesIndicator({ lives, maxLives = MAX_LIVES }: LivesIndicatorProps) {
  return (
    <div
      className="flex gap-2 text-2xl"
      aria-label={`Жизни: ${lives} из ${maxLives}`}
      data-testid="lives-indicator"
    >
      {Array.from({ length: maxLives }, (_, i) => (
        <span key={i} className={i < lives ? 'text-rose-500' : 'text-slate-300'}>
          ♡
        </span>
      ))}
    </div>
  );
}
