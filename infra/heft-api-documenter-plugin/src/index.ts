/**
 * The `@positron/heft-api-documenter-plugin` package provides a Heft task
 * plugin and runner for generating Markdown API documentation.
 *
 * @packageDocumentation
 */

import { ApiDocumenterPlugin } from "./plugin/api-documenter-plugin";

export type { ApiDocumenterConfigData } from "./config/api-documenter-config-data";
export type { DocumenterPluginEntry } from "./config/documenter-plugin-entry";
export type { DocumenterScope } from "./config/documenter-scope";
export type { ApiDocumenterPluginOptions } from "./plugin/api-documenter-plugin-options";
export type { ApiDocumenterRunnerOptions } from "./runner/api-documenter-runner-options";

export { ApiDocumenterConfigLoader } from "./config/api-documenter-config-loader";
export { DOCUMENTER_SCOPE } from "./config/documenter-scope";
export { ApiDocumenterPlugin } from "./plugin/api-documenter-plugin";
export { ApiDocumenterRunner } from "./runner/api-documenter-runner";

export default ApiDocumenterPlugin;
