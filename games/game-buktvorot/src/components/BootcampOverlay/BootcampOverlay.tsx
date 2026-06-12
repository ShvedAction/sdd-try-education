import { useEffect, useState } from 'react';
import type { DirectionQueues } from '../../types';
import { KeyboardMap } from '../KeyboardMap/KeyboardMap';
import styles from './BootcampOverlay.module.css';

const STEPS = [
  {
    title: 'Буквы — это направления',
    body: 'Сначала четыре буквы О А Л В — подсвеченные на клавиатуре. Они показывают, куда пойдёт персонаж: вверх, вниз, влево или вправо.',
  },
  {
    title: 'Печатай на клавиатуре',
    body: 'Нажми нужную букву на физической клавиатуре. Если путь свободен — шаг вперёд. Стена — только подсказка, жизнь не теряется.',
  },
  {
    title: 'Дойди до звезды',
    body: 'Следуй подсказкам, не торопись и дойди до финиша. Ошибся — попробуй другую подсвеченную букву.',
  },
] as const;

export interface BootcampOverlayProps {
  hints: DirectionQueues;
  onDismiss: () => void;
}

export function BootcampOverlay({ hints, onDismiss }: BootcampOverlayProps) {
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
        <KeyboardMap hints={hints} highlightChars={[hints.up[0], hints.right[0]]} />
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
