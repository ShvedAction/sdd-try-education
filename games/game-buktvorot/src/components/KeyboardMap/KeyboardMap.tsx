import type { CSSProperties } from 'react';
import { SPACE_CHAR } from '../../lib/curriculum/curriculumOrder';
import { YCUKEN_COL_COUNT, YCUKEN_LAYOUT, YCUKEN_ROW_COUNT } from '../../lib/keyboard/ycukenLayout';
import { SpaceGlyph } from '../SpaceGlyph/SpaceGlyph';
import styles from './KeyboardMap.module.css';

export interface KeyboardMapProps {
  highlightChars: string[];
  highlightSpace?: boolean;
  inputBlocked?: boolean;
  wrongKeyChar?: string | null;
  unlockedLetters?: string[];
}

const NEIGHBOR_COLOR = '#3b82f6';

function keysByRow() {
  const rows: (typeof YCUKEN_LAYOUT)[number][][] = Array.from({ length: YCUKEN_ROW_COUNT }, () => []);
  for (const key of YCUKEN_LAYOUT) {
    rows[key.row]?.push(key);
  }
  return rows;
}

const ROWS = keysByRow();

export function KeyboardMap({
  highlightChars,
  highlightSpace = false,
  inputBlocked = false,
  wrongKeyChar = null,
  unlockedLetters,
}: KeyboardMapProps) {
  const unlockedSet = unlockedLetters ? new Set(unlockedLetters) : null;
  const highlightSet = new Set(highlightChars);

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
            const isNeighbor = highlightSet.has(key.label);

            let className = styles.keyDimmed;
            let style: CSSProperties | undefined;

            if (isWrong) {
              className = styles.keyWrong;
            } else if (isNeighbor) {
              className = styles.keyHead;
              style = { backgroundColor: NEIGHBOR_COLOR };
            } else if (unlockedSet?.has(key.label)) {
              className = styles.keyUnlocked;
            }

            return (
              <span key={key.code} className={className} style={style}>
                {key.label}
              </span>
            );
          })}
        </div>
      ))}
      <div className={styles.spaceRow}>
        <span
          className={
            wrongKeyChar === SPACE_CHAR
              ? styles.spaceWrong
              : highlightSpace
                ? styles.spaceHighlight
                : styles.spaceDimmed
          }
        >
          <SpaceGlyph highlighted={highlightSpace && wrongKeyChar !== SPACE_CHAR} />
          <span className={styles.spaceLabel}>пробел</span>
        </span>
      </div>
      <p className={styles.legend}>Подсвечены буквы соседних клеток</p>
    </div>
  );
}
