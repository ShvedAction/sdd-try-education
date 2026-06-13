import { mapKeyToChar } from '../../keyboard/mapKeyToChar';
import type { LocaleBundle } from '../types';
import { CURRICULUM_ORDER } from './curriculum';
import { RU_LEXICON } from './lexicon';

export const ruLocaleBundle: LocaleBundle = {
  id: 'ru',
  curriculumOrder: CURRICULUM_ORDER,
  lexicon: RU_LEXICON,
  mapKeyToChar,
};
