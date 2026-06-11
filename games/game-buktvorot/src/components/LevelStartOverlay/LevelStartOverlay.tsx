import styles from './LevelStartOverlay.module.css';

export interface LevelStartOverlayProps {
  onStart?: () => void;
}

export function LevelStartOverlay({ onStart }: LevelStartOverlayProps) {
  return (
    <div className={styles.overlay} role="dialog" aria-label="Начало уровня">
      <p className={styles.title}>Готов?</p>
      <p className={styles.hint}>
        Нажми «Старт» или подсвеченную букву на клавиатуре, чтобы начать
      </p>
      {onStart && (
        <button
          type="button"
          onClick={onStart}
          className="min-h-touch rounded-xl bg-blue-500 px-5 py-2 text-base font-semibold text-white"
        >
          Старт
        </button>
      )}
    </div>
  );
}
