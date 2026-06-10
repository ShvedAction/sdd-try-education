/**
 * Maps KeyboardEvent.code to a Russian ЙЦУКЕН character (MVP subset).
 * Full layout mapping will expand in feature specs.
 */
const CODE_TO_CHAR: Record<string, string> = {
  KeyF: 'Ф',
  KeyV: 'В',
  KeyD: 'Д',
  KeyL: 'Л',
  KeyK: 'К',
  KeyA: 'А',
  KeyS: 'Ы',
  KeyR: 'Р',
  KeyG: 'П',
  KeyH: 'О',
  KeyJ: 'Ж',
};

export function mapKeyToChar(code: string): string | null {
  return CODE_TO_CHAR[code] ?? null;
}
