import { describe, expect, it } from 'vitest';
import { pickCurriculumLetter } from './pickCurriculumLetter';

describe('pickCurriculumLetter', () => {
  it('prefers letters not yet present in queues', () => {
    const queues = {
      up: ['О'],
      down: ['А'],
      left: ['Л'],
      right: ['В'],
    };
    const letter = pickCurriculumLetter(queues, 'up', ['О', 'А', 'Л', 'В', 'Ы', 'Д'], {
      boostLetters: ['Ы', 'Д'],
      rng: () => 0,
    });
    expect(['Ы', 'Д']).toContain(letter);
  });
});
