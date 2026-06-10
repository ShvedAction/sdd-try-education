import type { DirectionQueues } from '../../types';
import styles from './DirectionHints.module.css';

export interface DirectionHintsProps {
  hints: DirectionQueues;
}

export function DirectionHints({ hints }: DirectionHintsProps) {
  return (
    <div className={styles.root} aria-hidden>
      <span className={styles.up}>{hints.up[0]}</span>
      <span className={styles.down}>{hints.down[0]}</span>
      <span className={styles.left}>{hints.left[0]}</span>
      <span className={styles.right}>{hints.right[0]}</span>
    </div>
  );
}
