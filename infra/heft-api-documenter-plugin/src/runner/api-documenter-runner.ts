import type {
  RushConfiguration,
  RushConfigurationProject,
} from "@microsoft/rush-lib";
import type { IRigConfig } from "@rushstack/rig-package";
import type { ITerminal } from "@rushstack/terminal";
import { DocumenterConfig } from "@microsoft/api-documenter/lib/documenters/DocumenterConfig";
import { MarkdownDocumenter } from "@microsoft/api-documenter/lib/documenters/MarkdownDocumenter";
import { ApiModel } from "@microsoft/api-extractor-model";
import { RushConfiguration as RushConfig } from "@microsoft/rush-lib";
import {
  FileSystem,
  JsonFile,
  PackageName,
} from "@rushstack/node-core-library";
import { createRequire } from "node:module";
import * as path from "node:path";

import type { ApiDocumenterConfigData } from "../config/api-documenter-config-data";
import type { DocumenterPluginEntry } from "../config/documenter-plugin-entry";
import type { DocumenterScope } from "../config/documenter-scope";

import type { ApiDocumenterRunnerOptions } from "./api-documenter-runner-options";

/**
 * The {@link ApiDocumenterRunner} class loads `.api.json` models from Rush
 * workspace projects, generates Markdown files into `<projectFolder>/temp/api`,
 * and publishes owned documentation files to `outputFolder`.
 *
 * @public
 */
export class ApiDocumenterRunner {
  readonly #config: ApiDocumenterConfigData;

  readonly #projectFolder: string;

  readonly #rigConfig: IRigConfig | undefined;

  readonly #terminal: ITerminal;

  /**
   * Constructs a new {@link ApiDocumenterRunner} instance.
   *
   * @param options - Execution options containing project folder, config, and
   * terminal.
   */
  public constructor(options: ApiDocumenterRunnerOptions) {
    this.#config = options.config;
    this.#projectFolder = options.projectFolder;
    this.#rigConfig = options.rigConfig;
    this.#terminal = options.terminal;
  }

  /**
   * Executes the Markdown documentation generation and staging publication
   * pipeline.
   */
  public async runAsync(): Promise<void> {
    const rushConfiguration: RushConfiguration =
      RushConfig.loadFromDefaultLocation({
        startingFolder: this.#projectFolder,
      });

    const scope: DocumenterScope =
      this.#config.scope ?? "targetWithDependencies";

    const currentProject: RushConfigurationProject | undefined =
      rushConfiguration.tryGetProjectForPath(this.#projectFolder);

    const targetProjects: RushConfigurationProject[] =
      this.resolveTargetProjects(rushConfiguration, scope, currentProject);

    const apiModel: ApiModel = new ApiModel();
    const loadedUnscopedNames: string[] = await this.loadApiModelPackagesAsync(
      apiModel,
      targetProjects,
    );

    if (loadedUnscopedNames.length === 0) {
      this.#terminal.writeVerboseLine(
        "No api.json models found for target projects. " +
          "Skipping Markdown generation.",
      );

      return;
    }

    const stagingFolder: string = path.join(this.#projectFolder, "temp", "api");

    await FileSystem.ensureEmptyFolderAsync(stagingFolder);

    const documenterConfig: DocumenterConfig | undefined =
      await this.resolveDocumenterConfigAsync();

    const markdownDocumenter: MarkdownDocumenter = new MarkdownDocumenter({
      apiModel,
      documenterConfig,
      outputFolder: stagingFolder,
    });

    this.#terminal.writeLine(
      `Generating Markdown documentation into staging folder "${stagingFolder}"...`,
    );

    markdownDocumenter.generateFiles();

    const outputFolder: string = path.resolve(
      this.#projectFolder,
      this.#config.outputFolder ?? "docs",
    );

    const ownedUnscopedNames: readonly string[] =
      scope === "targetWithDependencies" && currentProject
        ? [PackageName.getUnscopedName(currentProject.packageName)]
        : loadedUnscopedNames;

    const writeRootIndex: boolean =
      this.#config.writeRootIndex ?? scope === "shouldPublish";

    await this.publishFromStagingAsync(
      stagingFolder,
      outputFolder,
      ownedUnscopedNames,
      writeRootIndex,
    );
  }

  protected async cleanPackageMarkdownFilesAsync(
    outputFolder: string,
    unscopedNames: readonly string[],
  ): Promise<void> {
    if (await FileSystem.existsAsync(outputFolder)) {
      const entries: string[] =
        await FileSystem.readFolderItemNamesAsync(outputFolder);

      for (const entry of entries) {
        const shouldDelete: boolean = unscopedNames.some(
          (name) => entry === `${name}.md` || entry.startsWith(`${name}.`),
        );

        if (shouldDelete) {
          await FileSystem.deleteFileAsync(path.join(outputFolder, entry));
        }
      }
    }
  }

  protected collectTransitiveDependencies(
    rootProject: RushConfigurationProject,
  ): RushConfigurationProject[] {
    const visited: Set<RushConfigurationProject> = new Set();

    const visit = (project: RushConfigurationProject): void => {
      if (!visited.has(project)) {
        visited.add(project);

        for (const dependency of project.dependencyProjects) {
          visit(dependency);
        }
      }
    };

    visit(rootProject);

    return Array.from(visited);
  }

  protected async loadApiModelPackagesAsync(
    apiModel: ApiModel,
    targetProjects: readonly RushConfigurationProject[],
  ): Promise<string[]> {
    const loadedUnscopedNames: string[] = [];

    for (const project of targetProjects) {
      const unscopedName: string = PackageName.getUnscopedName(
        project.packageName,
      );
      const apiJsonPath: string = path.join(
        project.projectFolder,
        "temp",
        `${unscopedName}.api.json`,
      );

      if (await FileSystem.existsAsync(apiJsonPath)) {
        apiModel.loadPackage(apiJsonPath);
        loadedUnscopedNames.push(unscopedName);
      }
    }

    return loadedUnscopedNames;
  }

  protected matchesPackageScopes(packageName: string): boolean {
    const packageScopes: readonly string[] | undefined =
      this.#config.packageScopes;

    if (!packageScopes || packageScopes.length === 0) {
      return true;
    }

    for (const scope of packageScopes) {
      const prefix: string = scope.endsWith("/") ? scope : `${scope}/`;

      if (packageName.startsWith(prefix)) {
        return true;
      }
    }

    return false;
  }

  protected async publishFromStagingAsync(
    stagingFolder: string,
    outputFolder: string,
    ownedUnscopedNames: readonly string[],
    writeRootIndex: boolean,
  ): Promise<void> {
    const cleanByPrefix: boolean = this.#config.cleanByPackagePrefix ?? true;

    await FileSystem.ensureFolderAsync(outputFolder);

    if (cleanByPrefix) {
      await this.cleanPackageMarkdownFilesAsync(
        outputFolder,
        ownedUnscopedNames,
      );
    } else {
      await FileSystem.ensureEmptyFolderAsync(outputFolder);
    }

    const stagedEntries: string[] =
      await FileSystem.readFolderItemNamesAsync(stagingFolder);

    for (const entry of stagedEntries) {
      const isOwnedFile: boolean = ownedUnscopedNames.some(
        (name) => entry === `${name}.md` || entry.startsWith(`${name}.`),
      );
      const isAllowedIndex: boolean = writeRootIndex && entry === "index.md";

      if (isOwnedFile || isAllowedIndex) {
        await FileSystem.copyFileAsync({
          destinationPath: path.join(outputFolder, entry),
          sourcePath: path.join(stagingFolder, entry),
        });
      }
    }
  }

  protected async resolveDocumenterConfigAsync(): Promise<
    DocumenterConfig | undefined
  > {
    const plugins: readonly DocumenterPluginEntry[] | undefined =
      this.#config.plugins;

    if (!plugins || plugins.length === 0) {
      return undefined;
    }

    const searchPaths: string[] = [this.#projectFolder];

    if (this.#rigConfig?.rigFound) {
      const rigProfileFolder: string =
        await this.#rigConfig.getResolvedProfileFolderAsync();

      searchPaths.unshift(rigProfileFolder);
    }

    const resolver = createRequire(path.join(searchPaths[0], "package.json"));

    const resolvedPlugins: DocumenterPluginEntry[] = plugins.map((entry) => ({
      ...entry,
      packageName: path.dirname(
        resolver.resolve(`${entry.packageName}/package.json`, {
          paths: searchPaths,
        }),
      ),
    }));

    const tempConfigPath: string = path.join(
      this.#projectFolder,
      "temp",
      "api-documenter.resolved.json",
    );

    await JsonFile.saveAsync(
      {
        newlineKind: "lf",
        outputTarget: this.#config.outputTarget ?? "markdown",
        plugins: resolvedPlugins,
      },
      tempConfigPath,
      { ensureFolderExists: true },
    );

    return DocumenterConfig.loadFile(tempConfigPath);
  }

  protected resolveTargetProjects(
    rushConfiguration: RushConfiguration,
    scope: DocumenterScope,
    currentProject: RushConfigurationProject | undefined,
  ): RushConfigurationProject[] {
    let candidates: RushConfigurationProject[];

    if (scope === "shouldPublish") {
      candidates = rushConfiguration.projects.filter(
        (project) => project.shouldPublish,
      );
    } else {
      if (!currentProject) {
        return [];
      }

      if (scope === "dependencies") {
        const directDeps = currentProject.packageJson.dependencies ?? {};

        candidates = Array.from(currentProject.dependencyProjects).filter(
          (project) => project.packageName in directDeps,
        );
      } else {
        candidates = this.collectTransitiveDependencies(currentProject);
      }
    }

    return candidates.filter((project) =>
      this.matchesPackageScopes(project.packageName),
    );
  }
}
