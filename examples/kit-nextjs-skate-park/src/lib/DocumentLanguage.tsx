'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const arabicLocale = (pathname: string) =>
  pathname
    .split('/')
    .filter(Boolean)
    .find((part) => part.toLowerCase().startsWith('ar'));

export function DocumentLanguage() {
  const pathname = usePathname();

  useEffect(() => {
    const locale = arabicLocale(pathname);
    document.documentElement.lang = locale ?? 'en';
    document.documentElement.dir = locale ? 'rtl' : 'ltr';
  }, [pathname]);

  return null;
}