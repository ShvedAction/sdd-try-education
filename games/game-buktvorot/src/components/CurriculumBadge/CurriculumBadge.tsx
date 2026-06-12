import styles from './CurriculumBadge.module.css';

export interface CurriculumBadgeProps {
  letters: string[];
  level?: number;
}

export function CurriculumBadge({ letters, level }: CurriculumBadgeProps) {
  return (
    <div className={styles.root} aria-label="Разблокированные буквы">
      <span className={styles.label}>
        {level !== undefined ? `Буквы (ур. ${level})` : 'Буквы'}
      </span>
      {letters.map((letter, index) => (
        <span key={`${letter}-${index}`} className={styles.chip}>
          {letter === ' ' ? 'пробел' : letter}
        </span>
      ))}
    </div>
  );
}
