// next-intl: dictionary lookup, and formatting in the route's language
import { useFormatter, useTranslations } from 'next-intl';
// Sitecore SDK: Text, RichText and DateField render fields; the rest are TypeScript types
import { Text, RichText, Field, ImageField, DateField, Item, Page } from '@sitecore-content-sdk/nextjs';

type OfferCardProps = {
  // Rendering parameters set on the component, always strings
  params: { [key: string]: string };
  // Page context, used here to detect editing mode
  page?: Page;
  // Datasource fields; optional because no datasource may be assigned
  fields?: {
        Title: Field<string>;
        // Droplink: the selected destination item with its own fields
        Destination?: DestinationItem;
        Discount: Field<number>;
        ValidFrom: Field<string>;
        ValidUntil: Field<string>;
        Terms: Field<string>;
    };
};


// Shape of the linked item: a standard Sitecore Item plus these fields
type DestinationItem = Item & {
  // The destination template's fields, all optional
  fields: {
    Name?: Field<string>;
    Summary?: Field<string>;
    Description?: Field<string>;
    HeroImage?: ImageField;
    Region?: Field<string>;
    FromPrice?: Field<number>;
    AirportCode?: Field<string>;
    Airport?: Field<string>;
  };
};


// Default variant; the export name matches the variant name in Sitecore
export const Default = ({ params, fields, page }: OfferCardProps) => {
  // Dictionary lookup; phrases are grouped under the site name (see src/i18n/request.ts)
  const t = useTranslations(page?.siteName);
  // Formats dates and numbers using the language from the route
  const format = useFormatter();
  // Formats a date; UTC keeps the calendar day the same everywhere
  const formatDate = (date: Date | null) =>
    date && format.dateTime(date, { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' });
  // Formats a number field, but keeps the raw editable field in editing mode
  const formatNumber = (field: Field<number>) =>
    page?.mode.isEditing ? <Text field={field} /> : format.number(Number(field.value));
  // Render nothing without a datasource
  if (!fields) return null;
  // True when the ShowDiscountBadge checkbox parameter is ticked
  const badge = params?.ShowDiscountBadge === '1';
  // Shortcut to the destination's fields; undefined if no destination is selected
  const destination = fields.Destination?.fields;
  return (

    // Card wrapper
    <article className="offer-card">
      {/* Offer title; Text keeps it editable in Pages */}
      <Text tag="h3" field={fields.Title} />

      {/* Destination name from the linked item */}
      <Text tag="h4" field={destination?.Name} />

      {/* Destination summary */}
      <Text tag="p" field={destination?.Summary} />

      {/* Show the price line only if there is a price */}
      {!!destination?.FromPrice?.value && (
        <p>
          {t('FromPrice')} {formatNumber(destination.FromPrice)}
        </p>
      )}

      {/* Show the discount if it has a value, or while editing so authors can fill it in */}
      {(!!fields.Discount?.value || page?.mode.isEditing) && (
        // Add the badge class when the parameter is on
        <p className={badge ? 'badge' : undefined}>
          {/* Discount label from the dictionary, then the number */}
          {t('Discount')} {formatNumber(fields.Discount)}
        </p>
      // End of the discount condition
      )}

      {/* Start date on its own line */}
      <p>
        {t('ValidFrom')} <DateField field={fields.ValidFrom} render={formatDate} />
      </p>

      {/* End date on its own line */}
      <p>
        {t('ValidUntil')} <DateField field={fields.ValidUntil} render={formatDate} />
      </p>

      {/* Terms label and rich text, shown if there are terms or the page is being edited */}
      {(!!fields.Terms?.value || page?.mode.isEditing) && (
        <div>
          <p>{t('Terms')}</p>
          {/* RichText renders the HTML from the field instead of showing the tags */}
          {/* The wrapper classes restore bullets and numbers for lists */}
          <div className="text-[0.85em] [&_ol]:list-decimal [&_ol]:ps-6 [&_ul]:list-disc [&_ul]:ps-6">
            <RichText field={fields.Terms} />
          </div>
        </div>
      )}

      {/* Static Book Now label from the dictionary */}
      <p>{t('BookNow')}</p>

    {/* Close the card */}
    </article>
  );
// End of the Default variant
};

// Compact variant; only needs the fields
export const Compact = ({ fields }: OfferCardProps) => {
  // Render nothing without a datasource
  if (!fields) return null;
  
  // Start of the markup
  return (
    // Card wrapper with an extra compact class
    <article className="offer-card offer-card--compact">
      {/* Offer title in bold */}
      <Text tag="strong" field={fields.Title} />
    {/* Close the card */}
    </article>
  );
// End of the Compact variant
};
