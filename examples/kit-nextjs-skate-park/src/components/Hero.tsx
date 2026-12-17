import {
    Field,
    ImageField,
    NextImage,
    Text,
} from '@sitecore-content-sdk/nextjs';

type HeroProps = {
  params: { [key: string]: string };
  fields?: {
    Heading: Field<string>;
    Text: Field<string>;
    Image: ImageField;
  };
};

export const Default = ({ params, fields }: HeroProps) => {
  if (!fields) {
    return <section>Hero: choose a datasource</section>;
  }

  const dark = params?.['Dark Background'] === '1';

  return (
    <section className={dark ? 'hero hero--dark' : 'hero'}>
        
      <NextImage field={fields.Image} width={1200} height={500} />
      <Text tag="h1" field={fields.Heading} />
      <Text tag="p" field={fields.Text} />
    </section>
  );
};