import { Text, RichText, Field } from '@sitecore-content-sdk/nextjs';
import { useTranslations } from 'next-intl';
//(usei18n and next-localiztion is used for page router in case of JSS Sitecore XP while //Sitecore AI uses App router so it is preferred to use useTranslations from next-intl)


type FaqItem = { id: string; fields: { Question: Field<string>; Answer: Field<string> } };
type FaqProps = { params: { [key: string]: string }; fields?: { items?: FaqItem[] } };

export const Default = ({ fields }: FaqProps) => {
  const t = useTranslations('falcon-shahdmahmoud');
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
          <summary><Text field={i.fields.Question} /></summary>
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