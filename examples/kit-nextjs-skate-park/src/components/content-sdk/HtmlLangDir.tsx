'use client';
import { useEffect } from 'react';

export default function HtmlLangDir({ locale }: { locale: string }) {
  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = locale.toLowerCase().startsWith('ar') ? 'rtl' : 'ltr';
  }, [locale]);
  return null;
}