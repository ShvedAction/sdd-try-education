import { SPACE_CHAR } from '../../lib/curriculum/curriculumOrder';
import type { TypedEntry } from '../../lib/stats/levelSessionStats';
import styles from './TypedTrail.module.css';

export interface TypedTrailProps {
  entries: readonly TypedEntry[];
}

function renderChar(entry: TypedEntry) {
  if (entry.char === SPACE_CHAR) {
    return (
      <span
        key={`${entry.atMs}-space`}
        className={entry.correct ? styles.space : styles.spaceWrong}
        aria-label="пробел"
      />
    );
  }
  return (
    <span key={`${entry.atMs}-${entry.char}`} className={entry.correct ? styles.char : styles.wrong}>
      {entry.char}
    </span>
  );
}

export function TypedTrail({ entries }: TypedTrailProps) {
  if (entries.length === 0) return null;

  return (
    <div className={styles.trail} aria-label="Напечатанные символы">
      {entries.map((entry) => renderChar(entry))}
    </div>
  );
}
