import { formatCpm, rollingCpm } from '../../lib/stats/computeTypingSpeed';
import type { TypedEntry } from '../../lib/stats/levelSessionStats';
import { WPM_ROLLING_WINDOW_SIZE } from '../../lib/stats/wpmConfig';
import styles from './TypingSpeedIndicator.module.css';

export interface TypingSpeedIndicatorProps {
  entries: readonly TypedEntry[];
  windowSize?: number;
}

export function TypingSpeedIndicator({
  entries,
  windowSize = WPM_ROLLING_WINDOW_SIZE,
}: TypingSpeedIndicatorProps) {
  const cpm = rollingCpm(entries, windowSize);
  if (entries.length < 2) return null;

  return (
    <p className={styles.indicator} aria-live="polite">
      <span className={styles.label}>Скорость</span>
      <span className={styles.value}>{formatCpm(cpm)}</span>
      <span className={styles.unit}>зн/мин</span>
    </p>
  );
}
