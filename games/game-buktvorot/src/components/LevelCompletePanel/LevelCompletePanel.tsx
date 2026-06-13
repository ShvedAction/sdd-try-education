import type { LevelSessionStats } from '../../lib/stats/levelSessionStats';
import { LevelStatsPanel } from '../LevelStatsPanel/LevelStatsPanel';
import { LivesIndicator } from '../LivesIndicator/LivesIndicator';
import styles from './LevelCompletePanel.module.css';

export interface LevelCompletePanelProps {
  level: number;
  lives: number;
  message: string;
  stats: LevelSessionStats;
  shortestPath: number;
  onNextLevel: () => void;
}

export function LevelCompletePanel({
  level,
  lives,
  message,
  stats,
  shortestPath,
  onNextLevel,
}: LevelCompletePanelProps) {
  return (
    <div className={styles.panel} role="status" aria-live="polite">
      <span className={styles.star} aria-hidden>
        ★
      </span>
      <p className={styles.title}>{message}</p>
      <p className={styles.subtitle}>Уровень {level} пройден</p>
      <LivesIndicator lives={lives} />
      <LevelStatsPanel stats={stats} shortestPath={shortestPath} />
      <button type="button" className={styles.button} onClick={onNextLevel}>
        Дальше
      </button>
    </div>
  );
}
