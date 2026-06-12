import { useEffect, useState } from 'react';
import { KeyboardMap } from '../KeyboardMap/KeyboardMap';
import styles from './BootcampOverlay.module.css';

const STEPS = [
  {
    title: 'Буквы на клетках',
    body: 'На каждой клетке лабиринта — буква. Печатай букву с соседней клетки, куда хочешь шагнуть.',
  },
  {
    title: 'Пробел — тоже клавиша',
    body: 'Если на соседней клетке отмечен пробел — нажми длинную клавишу внизу (Space).',
    space: true,
  },
  {
    title: 'Дойди до звезды',
    body: 'Смотри на поле, выбирай соседнюю букву и иди к финишу. Ошибся — попробуй другую.',
  },
] as const;

export interface BootcampOverlayProps {
  highlightChars: string[];
  highlightSpace?: boolean;
  onDismiss: () => void;
}

export function BootcampOverlay({
  highlightChars,
  highlightSpace = false,
  onDismiss,
}: BootcampOverlayProps) {
  const [step, setStep] = useState(0);
  const isLast = step >= STEPS.length - 1;
  const current = STEPS[step];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onDismiss();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onDismiss]);

  return (
    <div className={styles.overlay} role="dialog" aria-label="Обучение">
      <div className={styles.panel}>
        <div className={styles.stepDots}>
          {STEPS.map((_, i) => (
            <span key={i} className={i === step ? styles.dotActive : styles.dot} />
          ))}
        </div>
        <h2 className={styles.title}>{current.title}</h2>
        <p className={styles.body}>{current.body}</p>
        <KeyboardMap
          highlightChars={'space' in current ? [] : highlightChars.slice(0, 2)}
          highlightSpace={'space' in current ? true : highlightSpace}
        />
        <div className={styles.actions}>
          <button type="button" className={styles.secondary} onClick={onDismiss}>
            Пропустить
          </button>
          <button
            type="button"
            className={styles.primary}
            onClick={() => (isLast ? onDismiss() : setStep((s) => s + 1))}
          >
            {isLast ? 'Понятно' : 'Далее'}
          </button>
        </div>
      </div>
    </div>
  );
}
