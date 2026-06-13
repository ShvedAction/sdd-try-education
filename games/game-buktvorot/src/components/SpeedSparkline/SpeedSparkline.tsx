import { speedSeries } from '../../lib/stats/computeTypingSpeed';
import type { TypedEntry } from '../../lib/stats/levelSessionStats';
import { WPM_ROLLING_WINDOW_SIZE } from '../../lib/stats/wpmConfig';
import styles from './SpeedSparkline.module.css';

export interface SpeedSparklineProps {
  entries: readonly TypedEntry[];
  windowSize?: number;
}

const WIDTH = 200;
const HEIGHT = 48;

export function SpeedSparkline({
  entries,
  windowSize = WPM_ROLLING_WINDOW_SIZE,
}: SpeedSparklineProps) {
  const series = speedSeries(entries, windowSize).filter((v): v is number => v !== null);
  if (series.length < 2) return null;

  const min = Math.min(...series);
  const max = Math.max(...series);
  const range = max - min || 1;

  const points = series
    .map((value, index) => {
      const x = (index / (series.length - 1)) * WIDTH;
      const y = HEIGHT - ((value - min) / range) * (HEIGHT - 4) + 2;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className={styles.wrap} aria-hidden>
      <span className={styles.caption}>Скорость по ходу уровня</span>
      <svg className={styles.chart} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img">
        <title>График скорости печати</title>
        <polyline className={styles.line} points={points} />
      </svg>
    </div>
  );
}
