import Link from 'next/link';
import { Text } from '@sitecore-content-sdk/nextjs';

import { Field, ImageField, Item, Page } from '@sitecore-content-sdk/nextjs';

export type DestinationItem = Item & {
  fields: {
    Name?: Field<string>;
    Summary?: Field<string>;
    HeroImage?: ImageField;
    FromPrice?: Field<number>;
  };
};

export type DestinationListProps = {
  params: { [key: string]: string };
  page: Page;
  fields?: {
    Title?: Field<string>;
    Destinations?: DestinationItem[];
  };
};


export const Default = ({ fields }: DestinationListProps) => {
  if (!fields) return null;

  return (
    <section className="w-full">
      <Text tag="h2" field={fields.Title} />
      <ul>
        {fields.Destinations?.map((destination) => (
          <li key={destination.id}>
            <Link href={destination.url ?? '#'}>
              {destination.fields?.Name?.value || destination.displayName || destination.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};