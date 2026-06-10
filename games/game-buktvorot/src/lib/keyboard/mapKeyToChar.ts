/**
 * Maps KeyboardEvent.code (physical QWERTY position) → Russian ЙЦУКЕН letter.
 * Standard Windows/macOS Russian layout; uppercase for game queues.
 *
 * @see https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/code
 */
const CODE_TO_CHAR: Record<string, string> = {
  Backquote: 'Ё',

  KeyQ: 'Й',
  KeyW: 'Ц',
  KeyE: 'У',
  KeyR: 'К',
  KeyT: 'Е',
  KeyY: 'Н',
  KeyU: 'Г',
  KeyI: 'Ш',
  KeyO: 'Щ',
  KeyP: 'З',
  BracketLeft: 'Х',
  BracketRight: 'Ъ',

  KeyA: 'Ф',
  KeyS: 'Ы',
  KeyD: 'В',
  KeyF: 'А',
  KeyG: 'П',
  KeyH: 'Р',
  KeyJ: 'О',
  KeyK: 'Л',
  KeyL: 'Д',
  Semicolon: 'Ж',
  Quote: 'Э',

  KeyZ: 'Я',
  KeyX: 'Ч',
  KeyC: 'С',
  KeyV: 'М',
  KeyB: 'И',
  KeyN: 'Т',
  KeyM: 'Ь',
  Comma: 'Б',
  Period: 'Ю',
};

export function mapKeyToChar(code: string): string | null {
  return CODE_TO_CHAR[code] ?? null;
}

/** All mapped Russian letters (for tests / validation). */
export const MAPPED_RUSSIAN_LETTERS = Object.values(CODE_TO_CHAR);
