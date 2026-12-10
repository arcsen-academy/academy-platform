import { Text, RichText, Field, Page } from '@sitecore-content-sdk/nextjs';
import { useTranslations } from 'next-intl';

// Children of the FAQ datasource arrive in fields.items because the FAQ rendering
// uses the "Datasource Item Children Resolver" (checked in the Preview layout query).
type FaqItem = { id: string; fields: { Question: Field<string>; Answer: Field<string> } };
type FaqProps = {
  params: { [key: string]: string };
  page?: Page;
  fields?: { items?: FaqItem[] };
};

export const Default = ({ fields, page }: FaqProps) => {
  // The dictionary is stored in next-intl under the site name (src/i18n/request.ts).
  const t = useTranslations(page?.siteName);
  const items = fields?.items ?? [];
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

  return (
    <section className="faq">
      <h2>{t('Faq')}</h2>
      {items.map((i) => (
        <details key={i.id}>
          <summary>
            <Text field={i.fields.Question} />
          </summary>
          <RichText field={i.fields.Answer} />
        </details>
      ))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  );
};
