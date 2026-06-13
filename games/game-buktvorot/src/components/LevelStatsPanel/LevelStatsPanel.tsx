import {
  excessSteps,
  formatAccuracyPercent,
  type LevelSessionStats,
} from '../../lib/stats/levelSessionStats';
import { formatCpm, sessionCpm } from '../../lib/stats/computeTypingSpeed';
import { SpeedSparkline } from '../SpeedSparkline/SpeedSparkline';
import styles from './LevelStatsPanel.module.css';

export interface LevelStatsPanelProps {
  stats: LevelSessionStats;
  shortestPath: number;
}

export function LevelStatsPanel({ stats, shortestPath }: LevelStatsPanelProps) {
  const extra = excessSteps(stats, shortestPath);
  const cpm = sessionCpm(stats.typedLog);

  return (
    <div className={styles.panel} aria-label="Статистика уровня">
      <div className={styles.stat}>
        <span className={styles.label}>Точность</span>
        <span className={styles.value}>{formatAccuracyPercent(stats)}</span>
      </div>
      <div className={styles.stat}>
        <span className={styles.label}>Скорость</span>
        <span className={styles.value}>
          {formatCpm(cpm)}
          {cpm !== null && <span className={styles.unit}> зн/мин</span>}
        </span>
      </div>
      <div className={styles.stat}>
        <span className={styles.label}>Ошибки</span>
        <span className={styles.value}>{stats.wrongKeys}</span>
      </div>
      <div className={styles.stat}>
        <span className={styles.label}>Шаги</span>
        <span className={styles.value}>{stats.moves}</span>
      </div>
      <div className={styles.stat}>
        <span className={styles.label}>Кратчайший путь</span>
        <span className={styles.value}>{shortestPath}</span>
      </div>
      {extra > 0 && (
        <p className={styles.hint}>На {extra} шаг{extra === 1 ? '' : extra < 5 ? 'а' : 'ов'} длиннее кратчайшего</p>
      )}
      <SpeedSparkline entries={stats.typedLog} />
    </div>
  );
}
