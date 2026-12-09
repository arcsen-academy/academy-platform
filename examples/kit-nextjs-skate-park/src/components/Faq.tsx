import { Text, RichText, Field } from '@sitecore-content-sdk/nextjs';
import { useTranslations } from 'next-intl';
//(usei18n and next-localiztion is used for page router in case of JSS Sitecore XP while //Sitecore AI uses App router so it is preferred to use useTranslations from next-intl)

// One child item of the Faq List datasource. The "Datasource Item Children Resolver"
// on the FAQ rendering sends these children in fields.items (each with its own fields).
type FaqItem = { id: string; fields: { Question: Field<string>; Answer: Field<string> } };
type FaqProps = { params: { [key: string]: string }; fields?: { items?: FaqItem[] } };

export const Default = ({ fields }: FaqProps) => {
  // Dictionary label "Faq" (Sitecore dictionary loaded into next-intl)
  const t = useTranslations();
  const items = fields?.items ?? [];
  // Empty list (no Faq Items yet): render nothing
  if (!items.length) return null;

  // schema.org FAQPage JSON-LD built from the same items, so search and AI answer engines
  // can read each question and its answer as structured data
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
