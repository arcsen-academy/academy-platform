import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  // Supported languages
  locales: ['en', 'ar-EG'],

  // Default language
  defaultLocale: 'en',

  // No prefix for English
  localePrefix: 'as-needed',
});