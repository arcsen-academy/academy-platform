import { Text, Field } from '@sitecore-content-sdk/nextjs';

// Field names must match the Offer template in Sitecore (Project/seiftamer/Offer).
type OfferCardProps = {
  params: { [key: string]: string };
  fields?: { Title: Field<string>; 'Discount Percent': Field<number> };
};

// Main look. The badge is a rendering parameter (ShowDiscountBadge) -> arrives as params.ShowDiscountBadge === '1'.
export const Default = ({ params, fields }: OfferCardProps) => {
  if (!fields) return null; // null-safe: datasource not chosen yet
  const badge = params?.ShowDiscountBadge === '1';
  return (
    <article className="offer-card">
      {badge && <span className="badge">-20%</span>}
      <Text tag="h3" field={fields.Title} />
      <Text tag="p" field={fields['Discount Percent']} />
    </article>
  );
};

// Variant: second named export, same rendering and content, different layout.
export const Compact = ({ fields }: OfferCardProps) => {
  if (!fields) return null;
  return (
    <article className="offer-card offer-card--compact">
      <Text tag="strong" field={fields.Title} />
      <Text tag="span" field={fields['Discount Percent']} />
    </article>
  );
};
