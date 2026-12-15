import { defineRouting } from 'next-intl/routing';
import sitecoreConfig from 'sitecore.config';

const locales = Array.from(new Set([sitecoreConfig.defaultLanguage, 'ar']));

export const routing = defineRouting({
  // English is the default. Arabic is the second site language from the assignment.
  locales,

  // Used when no locale matches
  defaultLocale: sitecoreConfig.defaultLanguage,

  // No prefix is added for the default locale ("as-needed").
  // For other configuration options, refer to the next-intl documentation:
  // https://next-intl.dev/docs/routing/configuration
  localePrefix: 'as-needed',
});
