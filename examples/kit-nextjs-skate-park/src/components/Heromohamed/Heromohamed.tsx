import { Text, RichText, NextImage, Field, ImageField } from '@sitecore-content-sdk/nextjs';

type HeroProps = {
  params: { [key: string]: string };
  fields?: {
    Heading: Field<string>;
    Text: Field<string>;
    Image: ImageField;
  };
};

const DARK = 'DarkBackground'; // your parameter name from the layout JSON

export const Default = ({ params, fields }: HeroProps) => {
  if (!fields) {
    return <section className="hero">Hero: choose a datasource</section>;
  }
  const dark = params?.[DARK] === '1';
  return (
    // Two equal columns from medium screens up, stacked on small screens
    <section
      className={`${dark ? 'hero hero--dark' : 'hero'} grid w-full grid-cols-1 items-center gap-6 md:grid-cols-2`}
    >
      {/* 1.5em makes both the heading and the text 1.5 times their normal size */}
      <div className="text-[1.5em]">
        <Text tag="h1" field={fields.Heading} />
        <RichText field={fields.Text} />
      </div>
      <NextImage field={fields.Image} width={1200} height={300} className="h-auto w-full" />
    </section>
  );
};
