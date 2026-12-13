import type { IRigConfig } from "@rushstack/rig-package";
import type { ITerminal } from "@rushstack/terminal";
import {
  InheritanceType,
  ProjectConfigurationFile,
} from "@rushstack/heft-config-file";
import * as path from "node:path";

import type { ApiDocumenterConfigData } from "./api-documenter-config-data";

const SCHEMA_PATH: string = path.resolve(
  __dirname,
  "../schemas/api-documenter.schema.json",
);

const CONFIG_LOADER: ProjectConfigurationFile<ApiDocumenterConfigData> =
  new ProjectConfigurationFile<ApiDocumenterConfigData>({
    jsonSchemaPath: SCHEMA_PATH,
    projectRelativeFilePath: "config/api-documenter.json",
    propertyInheritance: {
      packageScopes: {
        inheritanceType: InheritanceType.replace,
      },
      plugins: {
        inheritanceType: InheritanceType.append,
      },
    },
  });

/**
 * The {@link ApiDocumenterConfigLoader} class loads and resolves
 * `config/api-documenter.json` with Heft-style `extends` inheritance.
 *
 * @public
 */
// eslint-disable-next-line @typescript-eslint/no-extraneous-class
export class ApiDocumenterConfigLoader {
  /**
   * Attempts to load and resolve `config/api-documenter.json` for the given
   * project folder.
   *
   * @param projectFolder - The absolute path to the target project directory.
   *
   * @param terminal - The terminal instance used for diagnostic logging.
   *
   * @param rigConfig - Optional rig configuration.
   *
   * @returns The resolved configuration object, or `undefined` if not found.
   */
  public static async tryLoadAsync(
    projectFolder: string,
    terminal: ITerminal,
    rigConfig?: IRigConfig,
  ): Promise<ApiDocumenterConfigData | undefined> {
    return await CONFIG_LOADER.tryLoadConfigurationFileForProjectAsync(
      terminal,
      projectFolder,
      rigConfig,
    );
  }
}
