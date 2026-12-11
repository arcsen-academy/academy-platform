import {
  Text,
  Image,
  RichText,
  Link,
} from '@sitecore-content-sdk/nextjs';

import { HeroProps } from './hero.props';

export const Default = (props: HeroProps) => {
  const { fields } = props;

  return (
    <div>
      <Text field={fields.Title} />
      <RichText field={fields.Description} />
      <Image field={fields.Image} />
      <Link field={fields['Button Link']} />
    </div>
  );
};