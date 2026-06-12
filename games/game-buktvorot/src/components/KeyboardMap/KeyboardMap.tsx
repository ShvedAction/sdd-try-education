import type { CSSProperties } from 'react';
import {
  DIRECTION_COLORS,
  getDirectionForHeadChar,
} from '../../lib/styles/directionTokens';
import type { DirectionQueues } from '../../types';
import { YCUKEN_COL_COUNT, YCUKEN_LAYOUT, YCUKEN_ROW_COUNT } from '../../lib/keyboard/ycukenLayout';
import styles from './KeyboardMap.module.css';

export interface KeyboardMapProps {
  hints: DirectionQueues;
  inputBlocked?: boolean;
  wrongKeyChar?: string | null;
  highlightChars?: string[];
  unlockedLetters?: string[];
}

function keysByRow() {
  const rows: (typeof YCUKEN_LAYOUT)[number][][] = Array.from({ length: YCUKEN_ROW_COUNT }, () => []);
  for (const key of YCUKEN_LAYOUT) {
    rows[key.row]?.push(key);
  }
  return rows;
}

const ROWS = keysByRow();

export function KeyboardMap({
  hints,
  inputBlocked = false,
  wrongKeyChar = null,
  highlightChars,
  unlockedLetters,
}: KeyboardMapProps) {
  const unlockedSet = unlockedLetters ? new Set(unlockedLetters) : null;
  const activeHighlights = highlightChars ?? [
    hints.up[0],
    hints.down[0],
    hints.left[0],
    hints.right[0],
  ];

  return (
    <div className={`${styles.root} ${inputBlocked ? styles.blocked : ''}`} aria-label="Клавиатура">
      {ROWS.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className={styles.row}
          style={{ gridTemplateColumns: `repeat(${YCUKEN_COL_COUNT}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: YCUKEN_COL_COUNT }, (_, col) => {
            const key = row.find((k) => k.col === col);
            if (!key) {
              return <span key={col} aria-hidden />;
            }

            const isWrong = wrongKeyChar === key.label;
            const direction = getDirectionForHeadChar(key.label, hints);
            const isHead = activeHighlights.includes(key.label) && direction !== null;

            let className = styles.keyDimmed;
            let style: CSSProperties | undefined;

            if (isWrong) {
              className = styles.keyWrong;
            } else if (isHead && direction) {
              className = styles.keyHead;
              style = { backgroundColor: DIRECTION_COLORS[direction] };
            } else if (unlockedSet?.has(key.label)) {
              className = styles.keyUnlocked;
            }

            return (
              <span
                key={key.code}
                className={className}
                style={style}
                title={isHead ? `Направление: ${direction}` : undefined}
              >
                {key.label}
              </span>
            );
          })}
        </div>
      ))}
      <p className={styles.legend}>Подсвеченные буквы — направления движения</p>
    </div>
  );
}
