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
