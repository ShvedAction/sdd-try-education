import styles from './FinishEdgeIndicator.module.css';

export interface FinishEdgeIndicatorProps {
  x: number;
  y: number;
  rotationDeg: number;
  ariaLabel: string;
}

export function FinishEdgeIndicator({ x, y, rotationDeg, ariaLabel }: FinishEdgeIndicatorProps) {
  return (
    <div
      className={styles.arrow}
      style={{ left: x, top: y, transform: `rotate(${rotationDeg}deg)` }}
      role="img"
      aria-label={ariaLabel}
    >
      <span className={styles.chevron} aria-hidden>
        ➤
      </span>
    </div>
  );
}
