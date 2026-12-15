import {
  Field,
  ImageField,
  LinkField,
  RichTextField,
} from '@sitecore-content-sdk/nextjs';

export type HeroFields = {
  Heading?: Field<string>;
  text?: RichTextField;
  image?: ImageField;
  'Button Link'?: LinkField;
};

export type HeroProps = {
  fields?: HeroFields;
  params?: {
    styles?: string;
    RenderingIdentifier?: string;
  };
}; 