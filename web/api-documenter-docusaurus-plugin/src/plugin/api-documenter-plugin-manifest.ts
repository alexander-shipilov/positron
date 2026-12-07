import type { IApiDocumenterPluginManifest } from "@microsoft/api-documenter";

import { createDocusaurusPlugin } from "./create-docusaurus-plugin";

/**
 * The {@link apiDocumenterPluginManifest} constant provides the default
 * `@microsoft/api-documenter` manifest loaded when referencing
 * `"@positron/docusaurus-api-documenter-plugin"` in `api-documenter.json`.
 *
 * @public
 */
export const apiDocumenterPluginManifest: IApiDocumenterPluginManifest =
  createDocusaurusPlugin();
