export interface LivesIndicatorProps {
  lives: number;
  maxLives?: number;
}

export function LivesIndicator({ lives, maxLives = 3 }: LivesIndicatorProps) {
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
