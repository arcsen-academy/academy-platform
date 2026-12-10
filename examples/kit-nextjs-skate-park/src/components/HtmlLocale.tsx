'use client';
import { useEffect } from 'react';

// The root <html> is rendered by app/layout.tsx, which does not know the route's locale.
// This sets lang and dir on <html> for the current locale: /ar-EG/... → lang="ar-EG" dir="rtl".
const RTL_LANGUAGES = ['ar', 'he', 'fa', 'ur'];

export default function HtmlLocale({ locale }: { locale: string }) {
  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = RTL_LANGUAGES.includes(locale.split('-')[0].toLowerCase()) ? 'rtl' : 'ltr';
  }, [locale]);
  return null;
}
