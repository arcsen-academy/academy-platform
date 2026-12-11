import { Text, RichText, NextImage, Field, ImageField } from '@sitecore-content-sdk/nextjs';
import { useTranslations } from 'next-intl';
import { ComponentProps } from 'src/lib/component-props';

type HeroProps = ComponentProps & {
  fields?: {
    Heading: Field<string>;
    Text: Field<string>;
    Image: ImageField;
  };
};

const DARK = 'DarkBackground'; // your parameter name from the layout JSON

// Builds /offers for English and /ar-EG/offers for Arabic (localePrefix: 'as-needed').
const localHref = (path: string, locale: string) =>
  locale.toLowerCase().startsWith('en') ? path : `/${locale}${path}`;

export const Default = ({ params, fields, page }: HeroProps) => {
  // src/i18n/request.ts stores the dictionary under the site name, so pass it as the namespace.
  const t = useTranslations(
    page?.siteName || process.env.NEXT_PUBLIC_DEFAULT_SITE_NAME || 'falcon-abdelrahmanhany'
  );
  const locale = page?.locale || 'en';

  if (!fields) {
    // Only authors see this, in the Page builder.
    return <section className="hero">Hero: choose a datasource</section>;
  }

  const dark = params?.[DARK] === '1';

  return (
    <section
      className={`component hero text-start ${dark ? 'hero--dark' : ''} ${params?.styles ?? ''}`}
      id={params?.RenderingIdentifier}
    >
      <NextImage field={fields.Image} width={1200} height={500} />
      <Text tag="h1" field={fields.Heading} />
      <RichText field={fields.Text} />
      <a
        href={localHref('/offers', locale)}
        className="btn mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white"
      >
        {t('BookNow')}
        <span aria-hidden="true" className="rtl:-scale-x-100">→</span>
      </a>
    </section>
  );
};