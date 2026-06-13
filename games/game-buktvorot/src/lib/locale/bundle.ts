import { ruLocaleBundle } from './ru';
import type { LocaleBundle, LocaleId } from './types';
import { DEFAULT_LOCALE } from './types';

const bundles: Record<LocaleId, LocaleBundle> = {
  ru: ruLocaleBundle,
};

export function getLocaleBundle(locale: LocaleId = DEFAULT_LOCALE): LocaleBundle {
  return bundles[locale];
}

export { DEFAULT_LOCALE } from './types';
export type { LocaleBundle, LocaleId } from './types';
