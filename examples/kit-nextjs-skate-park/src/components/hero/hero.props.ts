
import {
  Field,
  ImageField,
  LinkField,
  RichTextField,
} from '@sitecore-content-sdk/nextjs';

export type HeroFields = {
  Title: Field<string>;
  Description: RichTextField;
  Image: ImageField;
  "Button Link": LinkField;
};

export type HeroProps = {
  fields: HeroFields;
  params: {
    styles?: string;
    RenderingIdentifier?: string;
  };
};
