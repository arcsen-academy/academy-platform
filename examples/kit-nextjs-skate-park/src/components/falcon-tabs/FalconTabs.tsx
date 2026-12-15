import React, { JSX } from 'react';
import componentMap from '.sitecore/component-map';
import { AppPlaceholder, Field } from '@sitecore-content-sdk/nextjs';
import TabsShell from 'lib/ui/TabsShell';
import { FalconTabsFields, FalconTabsProps } from './falcon-tabs.props';

const MAX_TABS = 3; // matches the three Placeholder Settings items
const TAB_FIELDS = ['Tab 1', 'Tab 2', 'Tab 3'] as const;

const readTitle = (field?: Field<string> | { jsonValue?: Field<string> }): string => {
  if (!field) return '';
  const resolved = 'jsonValue' in field && field.jsonValue ? field.jsonValue : field;
  if (!('value' in resolved)) return '';
  return typeof resolved.value === 'string' ? resolved.value.trim() : '';
};

/** Titles from the datasource when one is set; otherwise the TabTitles parameter. */
const tabTitles = (
  tabTitlesParam: string | undefined,
  fields: FalconTabsFields | undefined,
  hasDatasource: boolean
): string[] => {
  if (hasDatasource) {
    return TAB_FIELDS.map((name) => readTitle(fields?.[name]))
      .filter(Boolean)
      .slice(0, MAX_TABS);
  }

  return (tabTitlesParam || 'Tab 1|Tab 2')
    .split('|')
    .map((title) => title.trim())
    .filter(Boolean)
    .slice(0, MAX_TABS);
};

export const Default = ({ params, rendering, page, fields }: FalconTabsProps): JSX.Element => {
  const { DynamicPlaceholderId: id, RenderingIdentifier, TabTitles } = params;
  const titles = tabTitles(TabTitles, fields, Boolean(rendering.dataSource));

  // One placeholder per tab. ${id} makes every copy of Falcon Tabs unique.
  const panels = titles.map((_, index) => (
    <AppPlaceholder
      key={index}
      name={`falcon-tab-${index + 1}-${id}`}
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
