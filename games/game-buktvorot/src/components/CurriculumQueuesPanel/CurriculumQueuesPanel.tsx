import { buildInitialQueues } from '../../lib/curriculum/buildInitialQueues';
import { getUnlockedLetters } from '../../lib/curriculum/getUnlockedLetters';
import { ControlMap } from '../ControlMap/ControlMap';
import styles from './CurriculumQueuesPanel.module.css';

export interface CurriculumQueuesPanelProps {
  level: number;
  seed?: number;
}

export function CurriculumQueuesPanel({ level, seed = 42 }: CurriculumQueuesPanelProps) {
  const letters = getUnlockedLetters(level);
  const queues = buildInitialQueues(level, seed);

  return (
    <div className={styles.root}>
      <p className={styles.meta}>
        Уровень {level}, seed {seed} — {letters.length} букв
      </p>
      <div className={styles.letters} aria-label="Разблокированные буквы">
        {letters.map((letter) => (
          <span key={letter} className={styles.chip}>
            {letter}
          </span>
        ))}
      </div>
      <ControlMap queues={queues} />
    </div>
  );
}
