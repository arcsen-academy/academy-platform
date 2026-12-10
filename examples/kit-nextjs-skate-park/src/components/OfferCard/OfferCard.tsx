import { Text, DateField, Field } from '@sitecore-content-sdk/nextjs';

type OfferCardProps = {
  params: { [key: string]: string };
  fields?: {
    Title: Field<string>;
    'Discount Percent': Field<string>;
    'Valid Until': Field<string>;
  };
};

export const Default = ({ params, fields }: OfferCardProps) => {
  if (!fields) {
    return <article className="offer-card">Offer Card: choose a datasource</article>;
  }
  const badge = params?.ShowDiscountBadge === '1';
  return (
    <article className="offer-card rounded-xl border p-6">
      {badge && (
        <span className="badge inline-block rounded bg-red-600 px-2 py-1 text-sm font-bold text-white">
          -<Text field={fields['Discount Percent']} />%
        </span>
      )}
      <Text tag="h3" field={fields.Title} className="mt-2 text-2xl font-bold" />
      <p>
        Valid until{' '}
        <DateField
          field={fields['Valid Until']}
          render={(d) => (d ? d.toLocaleDateString('en-GB') : '')}
        />
      </p>
    </article>
  );
};

export const Compact = ({ fields }: OfferCardProps) => {
  if (!fields) return null;
  return (
    <article className="offer-card offer-card--compact flex items-center gap-3 rounded-lg border px-4 py-2">
      <Text tag="strong" field={fields.Title} />
      <span>-<Text field={fields['Discount Percent']} />%</span>
    </article>
  );
};