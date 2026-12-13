import type {
  HeftConfiguration,
  IHeftTaskPlugin,
  IHeftTaskSession,
} from "@rushstack/heft";

import type { ApiDocumenterConfigData } from "../config/api-documenter-config-data";
import { ApiDocumenterConfigLoader } from "../config/api-documenter-config-loader";
import { ApiDocumenterRunner } from "../runner/api-documenter-runner";

import type { ApiDocumenterPluginOptions } from "./api-documenter-plugin-options";

/**
 * The {@link ApiDocumenterPlugin} class integrates
 * `@microsoft/api-documenter` into the Heft task lifecycle for Markdown
 * documentation generation.
 *
 * @public
 */
export class ApiDocumenterPlugin implements IHeftTaskPlugin<ApiDocumenterPluginOptions> {
  /**
   * Registers the Markdown documentation task hook on `taskSession`.
   *
   * @param taskSession - The active Heft task session.
   *
   * @param heftConfiguration - The resolved Heft project configuration.
   *
   * @param options - Optional task overrides from `heft.json`.
   */
  public apply(
    taskSession: IHeftTaskSession,
    heftConfiguration: HeftConfiguration,
    options: ApiDocumenterPluginOptions = {},
  ): void {
    taskSession.hooks.run.tapPromise(
      "api-documenter-md-plugin",
      async (): Promise<void> => {
        const projectFolder: string = heftConfiguration.buildFolderPath;

        const fileConfig: ApiDocumenterConfigData | undefined =
          await ApiDocumenterConfigLoader.tryLoadAsync(
            projectFolder,
            taskSession.logger.terminal,
            heftConfiguration.rigConfig,
          );

        const mergedConfig: ApiDocumenterConfigData = {
          ...fileConfig,
          ...(options.outputFolder !== undefined
            ? { outputFolder: options.outputFolder }
            : {}),
          ...(options.scope !== undefined ? { scope: options.scope } : {}),
          ...(options.cleanByPackagePrefix !== undefined
            ? { cleanByPackagePrefix: options.cleanByPackagePrefix }
            : {}),
          ...(options.writeRootIndex !== undefined
            ? { writeRootIndex: options.writeRootIndex }
            : {}),
        };

        const runner: ApiDocumenterRunner = new ApiDocumenterRunner({
          config: mergedConfig,
          projectFolder,
          rigConfig: heftConfiguration.rigConfig,
          terminal: taskSession.logger.terminal,
        });

        await runner.runAsync();
      },
    );
  }
}
