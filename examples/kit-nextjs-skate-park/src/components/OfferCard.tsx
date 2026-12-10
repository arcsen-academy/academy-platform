'use client';

import { Field, ImageField, NextImage, RichText, Text } from '@sitecore-content-sdk/nextjs';
import { useTranslations } from 'next-intl';

type OfferFields = {
  Title?: Field<string>;
  Discount?: Field<number | string>;
  Terms?: Field<string>;
  Price?: Field<string>;
  Image?: ImageField;
};

type OfferCardProps = {
  params: { [key: string]: string };
  fields?: OfferFields;
};

const priceLine = (fields: OfferFields, label: string) => {
  if (fields.Price) {
    return (
      <p className="offer-card__price">
        <span>{label}</span> <Text field={fields.Price} /> SAR
      </p>
    );
  }

  if (!fields.Discount) return null;

  return (
    <p className="offer-card__price">
      <span>{label}</span> <Text field={fields.Discount as Field<string>} />%
    </p>
  );
};

export const Default = ({ params, fields }: OfferCardProps) => {
  const t = useTranslations();
  if (!fields?.Title) return null;

  const showBadge = params?.ShowDiscountBadge === '1' && !!fields.Discount;

  return (
    <article className="offer-card">
      {fields.Image ? <NextImage field={fields.Image} width={400} height={240} /> : null}
      {showBadge ? (
        <span className="offer-card__badge">
          -<Text field={fields.Discount as Field<string>} />%
        </span>
      ) : null}
      <Text tag="h3" field={fields.Title} />
      {priceLine(fields, t('FromPrice'))}
      {fields.Terms ? <RichText field={fields.Terms} /> : null}
      <span className="offer-card__action">{t('BookNow')}</span>
    </article>
  );
};

export const Compact = ({ fields }: OfferCardProps) => {
  const t = useTranslations();
  if (!fields?.Title) return null;

  return (
    <article className="offer-card offer-card--compact">
      <Text tag="strong" field={fields.Title} />
      {priceLine(fields, t('FromPrice'))}
      <span className="offer-card__action">{t('ReadMore')}</span>
    </article>
  );
};
