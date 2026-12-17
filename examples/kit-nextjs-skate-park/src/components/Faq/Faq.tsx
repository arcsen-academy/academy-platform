import { Text, RichText, Field, RichTextField } from '@sitecore-content-sdk/nextjs';
import { useTranslations } from 'next-intl';
import { ComponentProps } from 'src/lib/component-props';

// One child of the Faq List, as the Datasource Item Children Resolver sends it.
type FaqItem = {
  id: string;
  name?: string;
  fields: {
    Question: Field<string>;
    Answer: RichTextField;
  };
};

// The resolver puts the children under fields.items.
// If the Preview IDE shows another name (step 9), change it here and below.
type FaqProps = ComponentProps & {
  fields?: { items?: FaqItem[] };
};

// src/i18n/request.ts stores the dictionary per site (messages[siteName]),
// so the lookup needs the site name as its namespace (Part 2.2).
const useLabels = (siteName?: string) =>
  useTranslations(siteName || process.env.NEXT_PUBLIC_DEFAULT_SITE_NAME || 'falcon-abdelrahmanhany');

export const Default = ({ fields, params, page }: FaqProps) => {
  const t = useLabels(page?.siteName);

  // Skip any item without a question: it would make the JSON-LD invalid.
  const items = (fields?.items ?? []).filter((i) => i?.fields?.Question?.value);
  if (!items.length) return null;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.fields.Question?.value,
      acceptedAnswer: { '@type': 'Answer', text: i.fields.Answer?.value },
    })),
  };

  // Escaping "<" keeps an answer from ever closing the script tag early.
  const ldJson = JSON.stringify(jsonLd).replace(/</g, '\\u003c');

  return (
    <section className={'component faq my-8 ' + (params?.styles ?? '')}>
      <h2 className="mb-4 text-2xl font-bold">{t('Faq')}</h2>
      {items.map((i) => (
        <details key={i.id} className="mb-3 rounded-xl border p-4">
          <summary className="cursor-pointer font-semibold">
            <Text field={i.fields.Question} />
          </summary>
          <RichText field={i.fields.Answer} className="mt-2" />
        </details>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson }} />
    </section>
  );
};