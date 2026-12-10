import {
  Text,
  RichText,
  DateField,
  NextImage,
  Field,
  ImageField,
  RichTextField,
  Page,
} from '@sitecore-content-sdk/nextjs';
import { useLocale, useTranslations } from 'next-intl';

// The starter loads the Sitecore dictionary into next-intl under the site name
// (src/i18n/request.ts: messages[site] = client.getDictionary(...)), so the
// site name is the namespace. Labels come from the Dictionary:
// FromPrice, Currency, ValidUntil, BookNow.
type OfferCardProps = {
  params: { [key: string]: string };
  page?: Page;
  fields?: {
    Title: Field<string>;
    'Discount Percent': Field<number>;
    'Valid Until': Field<string>;
    Terms: RichTextField;
    Destination?: {
      url?: string;
      fields?: {
        Name?: Field<string>;
        'Hero Image'?: ImageField;
        'From Price'?: Field<number>;
      };
    };
  };
};

const useOffer = (props: OfferCardProps) => {
  const t = useTranslations(props.page?.siteName);
  const locale = useLocale();
  const price = props.fields?.Destination?.fields?.['From Price']?.value;
  const priceText = price != null ? Number(price).toLocaleString(locale) : null;
  return { t, locale, priceText };
};

export const Default = (props: OfferCardProps) => {
  const { params, fields } = props;
  const { t, locale, priceText } = useOffer(props);
  if (!fields) return null;
  const discount = fields['Discount Percent']?.value;
  const showBadge = params?.ShowDiscountBadge === '1' && !!discount;
  const destination = fields.Destination;
  const image = destination?.fields?.['Hero Image'];

  return (
    <article className="offer-card" suppressHydrationWarning>
      {image?.value?.src && <NextImage field={image} width={400} height={240} />}
      {showBadge && <span className="badge">-{discount}%</span>}
      <Text tag="h3" field={fields.Title} />
      {destination?.fields?.Name && <Text tag="p" field={destination.fields.Name} />}
      {priceText && (
        <p className="price">
          {t('FromPrice')} <strong>{priceText} {t('Currency')}</strong>
        </p>
      )}
      <p className="valid-until">
        {t('ValidUntil')}{' '}
        <DateField
          field={fields['Valid Until']}
          render={(d) => d?.toLocaleDateString(locale)}
        />
      </p>
      <RichText field={fields.Terms} />
      {destination?.url && (
        <a className="book-now" href={destination.url}>
          {t('BookNow')}
        </a>
      )}
    </article>
  );
};

export const Compact = (props: OfferCardProps) => {
  const { fields } = props;
  const { t, priceText } = useOffer(props);
  if (!fields) return null;
  return (
    <article className="offer-card offer-card--compact" suppressHydrationWarning>
      <Text tag="strong" field={fields.Title} />
      {priceText && (
        <span className="price">
          {t('FromPrice')} {priceText} {t('Currency')}
        </span>
      )}
      <span>-{fields['Discount Percent']?.value}%</span>
    </article>
  );
};
