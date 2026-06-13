import type { GameContextValue } from '../../types';
import { BootcampOverlay } from '../BootcampOverlay/BootcampOverlay';
import { CurriculumBadge } from '../CurriculumBadge/CurriculumBadge';
import { KeyboardMap } from '../KeyboardMap/KeyboardMap';
import { LevelCompletePanel } from '../LevelCompletePanel/LevelCompletePanel';
import { LevelStartOverlay } from '../LevelStartOverlay/LevelStartOverlay';
import { LivesIndicator } from '../LivesIndicator/LivesIndicator';
import { MazeViewport } from '../MazeViewport/MazeViewport';
import { TypedTrail } from '../TypedTrail/TypedTrail';
import { TypingSpeedIndicator } from '../TypingSpeedIndicator/TypingSpeedIndicator';
import styles from './GameScreenView.module.css';

export interface GameScreenViewProps extends GameContextValue {
  onStart?: () => void;
  onRetry?: () => void;
  onNextLevel?: () => void;
  onResetProgress?: () => void;
  onDismissBootcamp?: () => void;
}

export function GameScreenView({
  status,
  level,
  lives,
  grid,
  finishPosition,
  cellLabels,
  position,
  neighborHighlightChars,
  highlightSpace,
  stats,
  shortestPath,
  message,
  lastPressedChar,
  unlockedLetters,
  onStart,
  onRetry,
  onNextLevel,
  onResetProgress,
  showBootcamp = false,
  onDismissBootcamp,
}: GameScreenViewProps) {
  const showControls = status !== 'won';
  const wrongKeyChar = status === 'inputBlocked' ? lastPressedChar : null;
  const showNeighborHighlights = status === 'playing' || status === 'inputBlocked';
  const showTypedTrail = status === 'playing' || status === 'inputBlocked';

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Букворот</h1>
          <p className="text-sm text-slate-500">Уровень {level}</p>
          {status !== 'idle' && (
            <CurriculumBadge letters={unlockedLetters} level={level} />
          )}
        </div>
        <div className={styles.headerActions}>
          {onResetProgress && (
            <button
              type="button"
              onClick={onResetProgress}
              className={styles.resetButton}
              title="Очистить localStorage и вернуться на уровень 1"
            >
              Сбросить прогресс
            </button>
          )}
          {status === 'idle' && onStart && (
            <button type="button" onClick={onStart} className={styles.startButton}>
              Старт
            </button>
          )}
          {status === 'lost' && onRetry && (
            <button type="button" onClick={onRetry} className={styles.retryButton}>
              Попробовать снова
            </button>
          )}
          <LivesIndicator lives={lives} />
        </div>
      </header>

      <div className={styles.grid}>
        <div className={styles.mazeColumn}>
          <div className={styles.mazeWrap}>
            <MazeViewport
              grid={grid}
              position={position}
              cellLabels={cellLabels}
              finishPosition={finishPosition}
              neighborHighlightChars={
                showNeighborHighlights ? neighborHighlightChars : []
              }
            />
            {status === 'idle' && <LevelStartOverlay onStart={onStart} />}
          </div>

          {showTypedTrail && (
            <>
              <TypingSpeedIndicator entries={stats.typedLog} />
              <TypedTrail entries={stats.typedLog} />
            </>
          )}

          {status === 'won' && onNextLevel ? (
            <LevelCompletePanel
              level={level}
              lives={lives}
              message={message}
              stats={stats}
              shortestPath={shortestPath}
              onNextLevel={onNextLevel}
            />
          ) : (
            <p className={styles.message} role="status">
              {message}
            </p>
          )}
        </div>

        {showControls && (
          <aside className={styles.sideColumn}>
            <KeyboardMap
              highlightChars={showNeighborHighlights ? neighborHighlightChars : []}
              highlightSpace={showNeighborHighlights && highlightSpace}
              inputBlocked={status === 'inputBlocked'}
              wrongKeyChar={wrongKeyChar}
              unlockedLetters={unlockedLetters}
            />
          </aside>
        )}
      </div>

      {showBootcamp && onDismissBootcamp && (
        <BootcampOverlay
          highlightChars={neighborHighlightChars}
          highlightSpace={highlightSpace}
          onDismiss={onDismissBootcamp}
        />
      )}
    </div>
  );
}
