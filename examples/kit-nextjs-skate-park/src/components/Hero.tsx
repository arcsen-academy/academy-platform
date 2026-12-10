import { Text, NextImage, Field, ImageField } from '@sitecore-content-sdk/nextjs';

// Falcon Air Hero: Heading, Text and an optional background Image from the Hero datasource.
// Rendering parameter "Dark Background" = 1 switches to light text on a dark background.
type HeroProps = {
  params: { [key: string]: string };
  fields?: {
    Heading?: Field<string>;
    Text?: Field<string>;
    Image?: ImageField;
  };
};

export const Default = ({ params, fields }: HeroProps) => {
  if (!fields) return null;
  const dark = params?.['Dark Background'] === '1';
  const hasImage = !!fields.Image?.value?.src;

  return (
    <section className={`falcon-hero${dark ? ' falcon-hero--dark' : ''}`}>
      {hasImage && (
        <NextImage field={fields.Image} className="falcon-hero__image" width={1600} height={600} />
      )}
      <div className="falcon-hero__content">
        {fields.Heading && <Text tag="h1" field={fields.Heading} />}
        {fields.Text && <Text tag="p" field={fields.Text} />}
      </div>
    </section>
  );
};
