import { Text, RichText, DateField, Field, RichTextField } from '@sitecore-content-sdk/nextjs';
import { useTranslations } from 'next-intl';
import { ComponentProps } from 'src/lib/component-props';

// The Destination droplink arrives as the linked item, in the page's language.
type DestinationItem = {
  id?: string;
  name?: string;
  fields?: {
    Name?: Field<string>;
    'From Price'?: Field<number | string>;
  };
};

type OfferFields = {
  Title: Field<string>;
  'Discount Percent': Field<number | string>;
  'Valid Until': Field<string>;
  Terms?: RichTextField;
  Destination?: DestinationItem;
};

type OfferCardProps = ComponentProps & {
  fields?: OfferFields;
};

// src/i18n/request.ts stores the dictionary under the site name (messages[parsedSite]),
// so every lookup needs the site name as its namespace.
const useLabels = (siteName?: string) =>
  useTranslations(siteName || process.env.NEXT_PUBLIC_DEFAULT_SITE_NAME || 'falcon-abdelrahmanhany');

// 1450 -> "SAR 1,450" in English, "١٬٤٥٠ ر.س." in ar-EG
const formatPrice = (value: number | string | undefined, locale: string) => {
  const n = Number(value);
  if (value === undefined || value === '' || Number.isNaN(n)) return '';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'SAR',
    maximumFractionDigits: 0,
  }).format(n);
};

// "31 March 2027" in English, "٣١ مارس ٢٠٢٧" in ar-EG
const formatDate = (date: Date | null | undefined, locale: string) =>
  date ? date.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' }) : '';

// Builds /contact for English and /ar-EG/contact for Arabic (localePrefix: 'as-needed').
const localHref = (path: string, locale: string) =>
  locale.toLowerCase().startsWith('en') ? path : `/${locale}${path}`;

export const Default = ({ params, fields, page }: OfferCardProps) => {
  const t = useLabels(page?.siteName);
  const locale = page?.locale || 'en';

  if (!fields) {
    // Only authors see this, in the Page builder.
    return <article className="offer-card rounded-xl border p-6">Offer Card: choose a datasource</article>;
  }

  const badge = params?.ShowDiscountBadge === '1';
  const price = formatPrice(fields.Destination?.fields?.['From Price']?.value, locale);

  return (
    <article
      className={`component offer-card rounded-xl border p-6 text-start ${params?.styles ?? ''}`}
      id={params?.RenderingIdentifier}
    >
      {badge && (
        <span className="badge inline-block rounded bg-red-600 px-2 py-1 text-sm font-bold text-white">
          -<Text field={fields['Discount Percent'] as Field<string>} />%
        </span>
      )}

      <Text tag="h3" field={fields.Title} className="mt-2 text-2xl font-bold" />

      {price && (
        <p className="mt-2 text-lg">
          {t('FromPrice')} <strong>{price}</strong>
        </p>
      )}

      <p className="mt-1 text-sm opacity-80">
        {t('ValidUntil')}{' '}
        <DateField field={fields['Valid Until']} render={(d) => formatDate(d, locale)} />
      </p>

      {fields.Terms?.value && (
        <details className="mt-3">
          <summary className="cursor-pointer font-semibold">{t('ReadMore')}</summary>
          <RichText field={fields.Terms} className="mt-2 text-sm" />
        </details>
      )}

      <a
        href={localHref('/contact', locale)}
        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white"
      >
        {t('BookNow')}
        <span aria-hidden="true" className="rtl:-scale-x-100">→</span>
      </a>
    </article>
  );
};

export const Compact = ({ params, fields, page }: OfferCardProps) => {
  const t = useLabels(page?.siteName);
  const locale = page?.locale || 'en';

  if (!fields) return null;

  const price = formatPrice(fields.Destination?.fields?.['From Price']?.value, locale);

  return (
    <article
      className={`component offer-card offer-card--compact flex flex-wrap items-center gap-3 rounded-lg border px-4 py-2 text-start ${params?.styles ?? ''}`}
      id={params?.RenderingIdentifier}
    >
      <Text tag="strong" field={fields.Title} />
      <span className="rounded bg-red-600 px-2 text-sm font-bold text-white">
        -<Text field={fields['Discount Percent'] as Field<string>} />%
      </span>
      {price && (
        <span className="ms-auto text-sm">
          {t('FromPrice')} {price}
        </span>
      )}
    </article>
  );
};
