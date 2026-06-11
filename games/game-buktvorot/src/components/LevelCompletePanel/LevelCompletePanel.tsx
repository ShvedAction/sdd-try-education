import { LivesIndicator } from '../LivesIndicator/LivesIndicator';
import styles from './LevelCompletePanel.module.css';

export interface LevelCompletePanelProps {
  level: number;
  lives: number;
  message: string;
  onNextLevel: () => void;
}

export function LevelCompletePanel({
  level,
  lives,
  message,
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
      <button type="button" className={styles.button} onClick={onNextLevel}>
        Дальше
      </button>
    </div>
  );
}
