'use client';

import { Field, RichText, Text } from '@sitecore-content-sdk/nextjs';
import { useTranslations } from 'next-intl';

type FaqItem = {
  id: string;
  fields: {
    Question: Field<string>;
    Answer: Field<string>;
  };
};

type FaqProps = {
  params: { [key: string]: string };
  fields?: { items?: FaqItem[] };
};

const plainText = (value?: string) =>
  (value ?? '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export const Default = ({ fields }: FaqProps) => {
  const t = useTranslations();
  const items = fields?.items ?? [];
  if (!items.length) return null;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.fields.Question?.value,
      acceptedAnswer: {
        '@type': 'Answer',
        text: plainText(item.fields.Answer?.value),
      },
    })),
  };

  return (
    <section className="faq">
      <h2>{t('Faq')}</h2>
      {items.map((item) => (
        <details key={item.id}>
          <summary>
            <Text field={item.fields.Question} />
          </summary>
          <RichText field={item.fields.Answer} />
        </details>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
};
