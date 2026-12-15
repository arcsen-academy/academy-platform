'use client';
import { useEffect } from 'react';

export default function HtmlDir({ locale }: { locale: string }) {
  useEffect(() => {
    const isArabic = locale.startsWith('ar');
    document.documentElement.lang = locale;
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
  }, [locale]);
  return null;
}