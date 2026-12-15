import { defineRouting } from 'next-intl/routing';
import sitecoreConfig from 'sitecore.config';

// Languages this head renders. 'ar-EG' must be listed (Sitecore language code, so Edge finds the Arabic versions) here: src/i18n/request.ts only loads a
// dictionary for locales in this list and silently falls back to the default (English) otherwise.
const ARABIC = 'ar-EG';

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: Array.from(new Set([sitecoreConfig.defaultLanguage, ARABIC])),

  // Used when no locale matches
  defaultLocale: sitecoreConfig.defaultLanguage,

  // No prefix is added for the default locale ("as-needed").
  // For other configuration options, refer to the next-intl documentation:
  // https://next-intl.dev/docs/routing/configuration
  localePrefix: 'as-needed',
});
