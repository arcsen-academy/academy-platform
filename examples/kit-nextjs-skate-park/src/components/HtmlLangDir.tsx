'use client';

import { useEffect } from 'react';
import { getDir } from 'src/lib/dir';

// Keeps <html lang dir> in step with the route's language. The root layout cannot read the
// route's locale (it renders above the [locale] segment), so the catch-all page mounts this.
export default function HtmlLangDir({ locale }: { locale: string }) {
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = getDir(locale);
  }, [locale]);
  return null;
}
