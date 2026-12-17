import { Text, NextImage, Field, ImageField } from '@sitecore-content-sdk/nextjs';
import { useTranslations } from 'next-intl';

type OfferCardProps = {
  params: { [key: string]: string };
  fields?: { Title: Field<string>; Price: Field<string>; Image: ImageField };
};

export const Default = ({ params, fields }: OfferCardProps) => {
  const t = useTranslations();

  if (!fields) return null;
  const badge = params?.ShowDiscountBadge === '1';
  return (
    <article className="offer-card">
      <NextImage field={fields.Image} width={400} height={240} />
      {badge && <span className="badge">-20%</span>}
      <Text tag="h3" field={fields.Title} />
      <span>
        {t('FromPrice')} <Text tag="span" field={fields.Price} />
      </span>
    </article>
  );
};

export const Compact = ({ fields }: OfferCardProps) => {
  const t = useTranslations();

  if (!fields) return null;
  return (
    <article className="offer-card offer-card--compact">
      <Text tag="strong" field={fields.Title} />
      <span>
        {t('FromPrice')} <Text tag="span" field={fields.Price} />
      </span>
    </article>
  );
};