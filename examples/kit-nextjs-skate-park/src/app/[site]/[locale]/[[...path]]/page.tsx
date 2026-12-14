import { isDesignLibraryPreviewData } from "@sitecore-content-sdk/nextjs/editing";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { draftMode, headers as nextHeaders } from "next/headers";
import { getPageMetadata } from "@sitecore-content-sdk/nextjs";
import type { SiteInfo } from "@sitecore-content-sdk/nextjs";
import sites from ".sitecore/sites.json";
import { routing } from "src/i18n/routing";
import scConfig from "sitecore.config";
import client from "src/lib/sitecore-client";
import Layout from "src/Layout";
import components from ".sitecore/component-map";
import Providers from "src/Providers";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { getBaseUrl } from "src/lib/utils";
import HtmlDir from "src/HtmlDir";

type PageProps = {
  params: Promise<{
    site: string;
    locale: string;
    path?: string[];
    [key: string]: string | string[] | undefined;
  }>;
};

type FooterRendering = {
  uid?: string;
  placeholders?: Record<string, FooterRendering[] | FooterRendering>;
  [key: string]: unknown;
};

// Temporary workaround for duplicate Footer renderings.
// Does not modify Sitecore content.
function deduplicateFooter(
  items: FooterRendering[]
): FooterRendering[] {
  const seen = new Set<string>();

  return items
    .filter((item) => {
      if (!item.uid) return true;

      const uid = item.uid.toLowerCase();

      if (seen.has(uid)) return false;

      seen.add(uid);
      return true;
    })
    .map((item) => {
      if (!item.placeholders) return item;

      const placeholders = { ...item.placeholders };

      for (const key of Object.keys(placeholders)) {
        const children = placeholders[key];

        if (Array.isArray(children)) {
          placeholders[key] = deduplicateFooter(children);
        }
      }

      return {
        ...item,
        placeholders,
      };
    });
}

export default async function Page({ params }: PageProps) {
  const { site, locale, path } = await params;
  const draft = await draftMode();
  const baseUrl = getBaseUrl();

  // Set site and locale for dictionary translations
  setRequestLocale(`${site}_${locale}`);

  // Fetch page data from Sitecore
  let page;

  if (draft.isEnabled) {
    const headers = await nextHeaders();
    const previewData = client.getPreviewData(headers);

    if (isDesignLibraryPreviewData(previewData)) {
      page = await client.getDesignLibraryData(previewData);
    } else {
      page = await client.getPreview(previewData);
    }
  } else {
    page = await client.getPage(path ?? [], { site, locale });
  }

  if (!page) {
    notFound();
  }

  // Deduplicate only the Footer placeholder tree.
  const route = page.layout.sitecore.route;
  const placeholders = route?.placeholders;
  const footer = placeholders?.["headless-footer"];

  if (Array.isArray(footer) && placeholders) {
    const cleanedFooter = deduplicateFooter(
     footer as unknown as FooterRendering[]
    );

    // Keep all other page placeholders unchanged.
    route.placeholders = {
      ...placeholders,
"headless-footer": cleanedFooter as unknown as typeof footer,    };
  }

  const componentProps = await client.getComponentData(
    page.layout,
    {},
    components
  );

  return (
    <NextIntlClientProvider>
      <HtmlDir locale={locale} />
      <Providers page={page} componentProps={componentProps}>
        <Layout page={page} baseUrl={baseUrl || undefined} />
      </Providers>
    </NextIntlClientProvider>
  );
}

// Generate static paths
export const generateStaticParams = async () => {
  if (
    process.env.NODE_ENV !== "development" &&
    scConfig.generateStaticPaths
  ) {
    const defaultSite = scConfig.defaultSite;

    const allowedSites = defaultSite
      ? sites
          .filter((site: SiteInfo) => site.name === defaultSite)
          .map((site: SiteInfo) => site.name)
      : sites.map((site: SiteInfo) => site.name);

    return await client.getAppRouterStaticParams(
      allowedSites,
      routing.locales.slice()
    );
  }

  return [];
};

type AuthoredField = {
  value?: unknown;
};

// Map Sitecore fields to SDK metadata fields
function toSdkMetadataFields(
  fields: Record<string, AuthoredField | undefined> | undefined
) {
  const text = (field?: AuthoredField) => {
    const value = field?.value;

    if (
      typeof value !== "string" &&
      typeof value !== "number"
    ) {
      return undefined;
    }

    return String(value) ? field : undefined;
  };

  // SEO title from Sitecore
  const title =
    text(fields?.["Meta Title"]) ??
    text(fields?.MetaTitle) ??
    text(fields?.Title) ??
    text(fields?.metadataTitle) ??
    text(fields?.pageTitle) ??
    text(fields?.ogTitle);

  // SEO description from Sitecore
  const description =
    text(fields?.["Meta Description"]) ??
    text(fields?.MetaDescription) ??
    text(fields?.baseMetadataDescription) ??
    text(fields?.metadataDescription) ??
    text(fields?.pageSummary) ??
    text(fields?.ogDescription);

  return {
    ...fields,
    Title: title,
    baseMetadataTitle:
      text(fields?.["Meta Title"]) ??
      text(fields?.baseMetadataTitle) ??
      text(fields?.metadataTitle) ??
      title,
    baseMetadataDescription: description,
    baseMetadataKeywords:
      text(fields?.baseMetadataKeywords) ??
      text(fields?.metadataKeywords),
    baseMetadataAuthor:
      text(fields?.baseMetadataAuthor) ??
      text(fields?.metadataAuthor),
    baseOgTitle:
      text(fields?.baseOgTitle) ??
      text(fields?.ogTitle) ??
      title,
    baseOgDescription:
      text(fields?.baseOgDescription) ??
      text(fields?.ogDescription) ??
      description,
    baseOgImage:
      fields?.baseOgImage ??
      fields?.ogImage ??
      fields?.thumbnailImage,
  };
}

// Generate SEO metadata for each page
export const generateMetadata = async ({
  params,
}: PageProps): Promise<Metadata> => {
  const baseUrl = getBaseUrl();
  const { path, site, locale } = await params;

  // Canonical URL
  const pathSegment = path?.length
    ? `/${path.join("/")}`
    : "";

  const canonicalUrl = baseUrl
    ? `${baseUrl}${pathSegment}`
    : undefined;

  const page = await client.getPage(path ?? [], {
    site,
    locale,
  });

  const route = page?.layout.sitecore.route;

  return {
    ...getPageMetadata(
      route && {
        ...route,
        fields: toSdkMetadataFields(
          route.fields as
            | Record<string, AuthoredField | undefined>
            | undefined
        ) as typeof route.fields,
      }
    ),
    ...(canonicalUrl && {
      alternates: {
        canonical: canonicalUrl,
      },
    }),
  };
};