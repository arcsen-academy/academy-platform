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
    <section className={dark ? 'hero hero--dark' : 'hero'}>
      <NextImage field={fields.Image} width={1200} height={500} />
      <Text tag="h1" field={fields.Heading} />
      <RichText field={fields.Text} />
    </section>
  );
};