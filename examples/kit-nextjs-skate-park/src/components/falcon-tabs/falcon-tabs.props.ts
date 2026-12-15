import { Field } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';

export type FalconTabsParams = ComponentProps['params'] & {
  DynamicPlaceholderId: string;
  TabTitles?: string;
};

/** Datasource fields for the optional translated tab titles. */
export type FalconTabsFields = {
  'Tab 1'?: Field<string>;
  'Tab 2'?: Field<string>;
  'Tab 3'?: Field<string>;
};

export type FalconTabsProps = ComponentProps & {
  params: FalconTabsParams;
  fields?: FalconTabsFields;
};
