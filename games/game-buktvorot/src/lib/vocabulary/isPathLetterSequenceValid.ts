export function isPathLetterSequenceValid(letters: readonly string[]): boolean {
  for (let i = 1; i < letters.length; i++) {
    if (letters[i] === letters[i - 1]) return false;
  }
  return true;
}
