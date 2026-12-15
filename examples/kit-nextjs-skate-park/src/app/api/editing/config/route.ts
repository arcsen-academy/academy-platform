import { createEditingConfigRouteHandler } from "@sitecore-content-sdk/nextjs/route-handler";
import components from ".sitecore/component-map";
import metadata from ".sitecore/metadata.json";
import clientComponents from ".sitecore/component-map.client";
import { allowLocalhostFromPages } from "src/lib/editing-private-network";

/**
 * This API route is used by Sitecore Editor in XM Cloud
 * to determine feature compatibility and configuration.
 */

const handlers = createEditingConfigRouteHandler({
  components,
  clientComponents,
  metadata,
});

export const GET = allowLocalhostFromPages(handlers.GET);
export const OPTIONS = allowLocalhostFromPages(handlers.OPTIONS);
