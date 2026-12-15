import {
  Text,
  Image,
  RichText,
  Link,
} from '@sitecore-content-sdk/nextjs';

import { HeroProps } from './hero.props';

export const Default = (props: HeroProps) => {
  const { fields } = props;

  if (!fields) {
    return null;
  }

  return (
    <div>
      {fields.Heading && <Text field={fields.Heading} />}
      {fields.text && <RichText field={fields.text} />}
      {fields.image && <Image field={fields.image} />}
      {fields['Button Link'] && <Link field={fields['Button Link']} />}
    </div>
  );
};
