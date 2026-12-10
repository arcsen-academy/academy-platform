import { Text, NextImage, Field, ImageField } from '@sitecore-content-sdk/nextjs';

type HeroProps = {
  params: { [key: string]: string };
  fields?: {
    heading?: Field<string>;
    text?: Field<string>;
    image?: ImageField;
  };
};

export const Default = ({ fields }: HeroProps) => {
  if (!fields) {
    return (
      <section className="hero">
        <span className="is-empty-hint">Hero</span>
      </section>
    );
  }

  return (
    <section className="hero">
      {fields.image && (
        <NextImage
          field={fields.image}
          width={600}
          height={300}
          className="w-full max-w-md h-auto object-cover"
        />
      )}
      <div className="hero-content">
        <Text tag="h1" field={fields.heading} />
        <Text tag="p" field={fields.text} />
      </div>
    </section>
  );
};

