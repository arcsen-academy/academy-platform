// Text direction from the route locale. Plain module (no 'use client') so server components can call it.
const RTL_LANGS = ['ar', 'he', 'fa', 'ur'];
export const getDir = (locale: string) =>
  RTL_LANGS.includes(locale.split('-')[0].toLowerCase()) ? 'rtl' : 'ltr';
