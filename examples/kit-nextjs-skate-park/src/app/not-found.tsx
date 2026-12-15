import Link from 'next/link';
import { Metadata } from 'next';
import { ErrorPage } from '@sitecore-content-sdk/nextjs';
import client from 'lib/sitecore-client';
import scConfig from 'sitecore.config';
import Layout from 'src/Layout';
import Providers from 'src/Providers';
import { NextIntlClientProvider } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';


// Metadata for 404 Not Found page
export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default async function NotFound() {
  if (scConfig.defaultSite) {
    // The site's 404 page (Settings → Error404Page) renders the full site Layout, whose
    // components call next-intl's useTranslations(). Like page.tsx, set the request locale
    // ("{site}_{locale}", read by src/i18n/request.ts) and wrap the Layout in the provider,
    // otherwise `next build` fails while prerendering /_not-found.
    setRequestLocale(`${scConfig.defaultSite}_${scConfig.defaultLanguage}`);

    try {
      const page = await client.getErrorPage(ErrorPage.NotFound, {
        site: scConfig.defaultSite,
        locale: scConfig.defaultLanguage,
      });

      if (page) {
        return (
          <NextIntlClientProvider>
            <Providers page={page}>
              <Layout page={page} />
            </Providers>
          </NextIntlClientProvider>
        );
      }
    } catch (error) {
      // Fall back to the plain 404 below instead of failing the build.
      console.error('Error fetching 404 page:', error);
    }
  }

  return (
    <div style={{ padding: 10 }}>
      <h1>Page not found</h1>
      <p>This page does not exist.</p>
      <Link href="/">Go to the Home page</Link>
    </div>
  );
}
