import Link from "next/link";
import { ErrorPage, getCachedPageParams } from "@sitecore-content-sdk/nextjs";
import client from "lib/sitecore-client";
import scConfig from "sitecore.config";
import Layout from "src/Layout";
import Providers from "src/Providers";
import { NextIntlClientProvider } from "next-intl";
import { headers } from "next/headers";
import HtmlLangDir from "src/components/HtmlLangDir";
import { getDir } from "src/lib/dir";

export default async function NotFound() {
  const cached = getCachedPageParams();
  // The page cache is empty when Next renders this boundary, so fall back to the
  // request headers the Sitecore proxy sets: x-sc-locale ("ar-EG") and
  // x-sc-rewrite ("/<site>/<locale>/<path>"). Without this the 404 page is always English.
  const h = await headers();
  const rewriteSite = h.get("x-sc-rewrite")?.split("/")[1];
  const site = cached.site || rewriteSite;
  const locale = cached.locale || h.get("x-sc-locale") || undefined;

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
