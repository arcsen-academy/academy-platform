// src/components/falcon-tabs/falcon-tabs.props.ts
import { ComponentProps } from 'lib/component-props';

export type FalconTabsParams = ComponentProps['params'] & {
  DynamicPlaceholderId: string;
  TabTitles?: string;
};

export type FalconTabsProps = ComponentProps & {
  params: FalconTabsParams;
};
