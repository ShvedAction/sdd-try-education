export interface KeyboardKeyDef {
  code: string;
  label: string;
  row: number;
  col: number;
}

/** Standard Russian ЙЦУКЕН — physical key positions for KeyboardMap. */
export const YCUKEN_LAYOUT: readonly KeyboardKeyDef[] = [
  { code: 'Backquote', label: 'Ё', row: 0, col: 0 },

  { code: 'KeyQ', label: 'Й', row: 1, col: 0 },
  { code: 'KeyW', label: 'Ц', row: 1, col: 1 },
  { code: 'KeyE', label: 'У', row: 1, col: 2 },
  { code: 'KeyR', label: 'К', row: 1, col: 3 },
  { code: 'KeyT', label: 'Е', row: 1, col: 4 },
  { code: 'KeyY', label: 'Н', row: 1, col: 5 },
  { code: 'KeyU', label: 'Г', row: 1, col: 6 },
  { code: 'KeyI', label: 'Ш', row: 1, col: 7 },
  { code: 'KeyO', label: 'Щ', row: 1, col: 8 },
  { code: 'KeyP', label: 'З', row: 1, col: 9 },
  { code: 'BracketLeft', label: 'Х', row: 1, col: 10 },
  { code: 'BracketRight', label: 'Ъ', row: 1, col: 11 },

  { code: 'KeyA', label: 'Ф', row: 2, col: 0 },
  { code: 'KeyS', label: 'Ы', row: 2, col: 1 },
  { code: 'KeyD', label: 'В', row: 2, col: 2 },
  { code: 'KeyF', label: 'А', row: 2, col: 3 },
  { code: 'KeyG', label: 'П', row: 2, col: 4 },
  { code: 'KeyH', label: 'Р', row: 2, col: 5 },
  { code: 'KeyJ', label: 'О', row: 2, col: 6 },
  { code: 'KeyK', label: 'Л', row: 2, col: 7 },
  { code: 'KeyL', label: 'Д', row: 2, col: 8 },
  { code: 'Semicolon', label: 'Ж', row: 2, col: 9 },
  { code: 'Quote', label: 'Э', row: 2, col: 10 },

  { code: 'KeyZ', label: 'Я', row: 3, col: 0 },
  { code: 'KeyX', label: 'Ч', row: 3, col: 1 },
  { code: 'KeyC', label: 'С', row: 3, col: 2 },
  { code: 'KeyV', label: 'М', row: 3, col: 3 },
  { code: 'KeyB', label: 'И', row: 3, col: 4 },
  { code: 'KeyN', label: 'Т', row: 3, col: 5 },
  { code: 'KeyM', label: 'Ь', row: 3, col: 6 },
  { code: 'Comma', label: 'Б', row: 3, col: 7 },
  { code: 'Period', label: 'Ю', row: 3, col: 8 },
] as const;

export const YCUKEN_ROW_COUNT = 4;
export const YCUKEN_COL_COUNT = 12;

import { SPACE_CHAR } from '../curriculum/curriculumOrder';

const CODE_TO_CHAR = Object.fromEntries(YCUKEN_LAYOUT.map((k) => [k.code, k.label]));
const CHAR_TO_CODE = Object.fromEntries(YCUKEN_LAYOUT.map((k) => [k.label, k.code]));

export function mapKeyToChar(code: string): string | null {
  if (code === 'Space') return SPACE_CHAR;
  return CODE_TO_CHAR[code] ?? null;
}

export function charToKeyCode(char: string): string | null {
  return CHAR_TO_CODE[char] ?? null;
}

export const MAPPED_RUSSIAN_LETTERS = YCUKEN_LAYOUT.map((k) => k.label);
