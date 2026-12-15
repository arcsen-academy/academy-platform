import Link from "next/link";
import { ErrorPage, getCachedPageParams } from "@sitecore-content-sdk/nextjs";
import client from "lib/sitecore-client";
import scConfig from "sitecore.config";
import Layout from "src/Layout";
import Providers from "src/Providers";
import { NextIntlClientProvider } from "next-intl";
import HtmlLangDir from "src/components/HtmlLangDir";
import { getDir } from "src/lib/dir";

export default async function NotFound() {
  // Next renders a segment's not-found.tsx on the server together with every page of that
  // segment, not only on a real 404. Pages are cached with ISR (revalidate in page.tsx), and
  // headers() is not allowed in a cached render ("Page changed from static to dynamic at
  // runtime, reason: headers"), so the locale can't come from the request headers here.
  // Use the SDK's cached page params and fall back to the site's defaults.
  const cached = getCachedPageParams();
  const site = cached.site;
  const locale = cached.locale || undefined;

  try {
    const page = await client.getErrorPage(ErrorPage.NotFound, {
      site: site || scConfig.defaultSite,
      locale: locale || scConfig.defaultLanguage,
    });

    if (page) {
      return (
        <NextIntlClientProvider>
          {/* same lang/dir wrapper as page.tsx so the Arabic 404 page renders right-to-left */}
          <div lang={locale} dir={getDir(locale ?? "")}>
            <HtmlLangDir locale={locale ?? ""} />
            <Providers page={page}>
              <Layout page={page} />
            </Providers>
          </div>
        </NextIntlClientProvider>
      );
    }
  } catch (error) {
    console.error("Error fetching 404 page:", error);
  }

  return (
    <div style={{ padding: 10 }}>
      <h1>Page not found</h1>
      <p>This page does not exist.</p>
      <Link href="/">Go to the Home page</Link>
    </div>
  );
}
