/**
 * Maps KeyboardEvent.code to a Russian ЙЦУКЕН character (MVP subset).
 * Full layout mapping will expand in feature specs.
 */
const CODE_TO_CHAR: Record<string, string> = {
  KeyF: 'А',
  KeyV: 'Б',
  KeyD: 'В',
  KeyL: 'Д',
  KeyK: 'Л',
  KeyA: 'Ф',
  KeyS: 'Ы',
  KeyR: 'К',
  KeyG: 'П',
  KeyH: 'Р',
  KeyJ: 'О',
  KeyM: 'Ь',
  KeyN: 'Т',
  KeyX: 'Ч',
  BracketLeft: 'Х',
  BracketRight: 'Ъ',
  Semicolon: 'Ж',
};

export function mapKeyToChar(code: string): string | null {
  return CODE_TO_CHAR[code] ?? null;
}
