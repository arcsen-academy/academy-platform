import { Field, RichText, Text } from '@sitecore-content-sdk/nextjs';
import { useTranslations } from 'next-intl';

type OfferCardProps = {
  params: { [key: string]: string };
  fields?: {
    Title: Field<string>;
    'Discount Percent': Field<number>;
    Terms: Field<string>;
  };
};

export const Default = ({ fields, params }: OfferCardProps) => {
    const t = useTranslations();
    if (!fields) return <p>Choose an offer datasource</p>;

  return (
    <section style={{ border: '1px solid gray', padding: 20 }}>
      <Text tag="h2" field={fields.Title} />

      <button>{t('BookNow')}</button>
      
      {params?.ShowDiscountBadge === '1' && (
        <strong>{fields['Discount Percent']?.value}% OFF</strong>
      )}

      <RichText field={fields.Terms} />
    </section>
  );
};

export const Compact = ({ fields, params }: OfferCardProps) => {
  const t = useTranslations();
  if (!fields) return <p>Choose an offer datasource</p>;

  return (
    <section style={{ border: '1px solid gray', padding: 10 }}>
      <Text tag="h4" field={fields.Title} />

      {params?.ShowDiscountBadge === '1' && (
        <span>{fields['Discount Percent']?.value}% OFF</span>
      )}
    </section>
  );
};