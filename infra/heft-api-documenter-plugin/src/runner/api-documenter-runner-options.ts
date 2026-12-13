import type { IRigConfig } from "@rushstack/rig-package";
import type { ITerminal } from "@rushstack/terminal";

import type { ApiDocumenterConfigData } from "../config/api-documenter-config-data";

/**
 * The {@link ApiDocumenterRunnerOptions} interface defines execution inputs
 * for {@link ApiDocumenterRunner}.
 *
 * @public
 */
export interface ApiDocumenterRunnerOptions {
  /**
   * The resolved configuration data from `config/api-documenter.json`.
   */
  readonly config: ApiDocumenterConfigData;

  /**
   * The absolute path to the project executing the documentation build.
   */
  readonly projectFolder: string;

  /**
   * Optional rig configuration used to resolve plugin packages.
   */
  readonly rigConfig?: IRigConfig;

  /**
   * The terminal instance used for progress and warning messages.
   */
  readonly terminal: ITerminal;
}
