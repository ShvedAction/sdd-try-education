import styles from './SpaceGlyph.module.css';

export interface SpaceGlyphProps {
  highlighted?: boolean;
}

export function SpaceGlyph({ highlighted = false }: SpaceGlyphProps) {
  return (
    <span
      className={`${styles.glyph} ${highlighted ? styles.highlighted : ''}`}
      aria-label="пробел"
      role="img"
    />
  );
}
