import { Text, NextImage, Field, ImageField, DateField , FieldMetadata } from '@sitecore-content-sdk/nextjs';
import { useTranslations } from 'next-intl';
type OfferCardProps = {
  params: { [key: string]: string };
  fields?: {
  'Valid From': Field<string>; Title: Field<string>; Discount : Field<string>; Price: Field<string> 
};
};

export const Default = ({ params, fields }: OfferCardProps) => {
  const t = useTranslations('falcon-karima');
  if (!fields) return null;
  const badge = params?.ShowDiscountBadge === '1';
  return (
    <article className="offer-card">
      {/* <NextImage field={fields.Image} width={400} height={240} />
      {badge && <span className="badge">-20%</span>} */}
      <Text tag="h3" field={fields.Title} />
      <Text tag="p" field={fields.Discount} />
      <span>{t('FromPrice')} {fields.Price?.value} SAR</span>
      <DateField
  field={fields['Valid From']}
  render={(date) =>
    date!.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }
/>
    </article>
  );
};

export const Compact = ({ fields }: OfferCardProps) => {
  if (!fields) return null;
  return (
    <article className="offer-card offer-card--compact">
      <Text tag="strong" field={fields.Title} />
      <Text tag="span" field={fields.Discount} />
    </article>
  );
};
