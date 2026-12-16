// src/components/falcon-tabs/FalconTabs.tsx
import React, { JSX } from 'react';
import componentMap from '.sitecore/component-map';
import { AppPlaceholder } from '@sitecore-content-sdk/nextjs';
import TabsShell from 'lib/ui/TabsShell';
import { FalconTabsProps } from './falcon-tabs.props';

const MAX_TABS = 3; // matches the three Placeholder Settings items

export const Default = ({ params, rendering, page }: FalconTabsProps): JSX.Element => {
  const { DynamicPlaceholderId: id, RenderingIdentifier, TabTitles } = params;

  // "Economy|Business|First" → ["Economy", "Business", "First"]
  const titles = (TabTitles || 'Tab 1|Tab 2')
    .split('|')
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, MAX_TABS);

  // One placeholder per tab. ${id} makes every copy of Falcon Tabs unique.
  const panels = titles.map((_, i) => (
    <AppPlaceholder
      key={i}
      name={`falcon-tab-${i + 1}-${id}`}
      rendering={rendering}
      page={page}
      componentMap={componentMap}
    />
  ));

  return (
    <TabsShell
      id={RenderingIdentifier || `falcon-tabs-${id}`}
      titles={titles}
      panels={panels}
      showAll={page.mode.isEditing}
    />
  );
};
