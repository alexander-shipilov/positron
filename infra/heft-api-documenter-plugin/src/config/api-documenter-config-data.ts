import type { DocumenterPluginEntry } from "./documenter-plugin-entry";
import type { DocumenterScope } from "./documenter-scope";

/**
 * The {@link ApiDocumenterConfigData} interface represents the raw JSON
 * structure of `config/api-documenter.json`.
 *
 * @public
 */
export interface ApiDocumenterConfigData {
  /**
   * Whether to remove existing `<unscoped-name>.*` files before copying from
   * staging to `outputFolder`.
   */
  readonly cleanByPackagePrefix?: boolean;

  /**
   * The destination directory relative to the configuration project folder.
   */
  readonly outputFolder?: string;

  /**
   * The output format target (explicitly restricted to `"markdown"`).
   */
  readonly outputTarget?: "markdown";

  /**
   * Optional list of npm scopes (e.g. `"@positron"`) used to filter packages.
   */
  readonly packageScopes?: readonly string[];

  /**
   * Native `MarkdownDocumenterFeature` plugin descriptors.
   */
  readonly plugins?: readonly DocumenterPluginEntry[];

  /**
   * The workspace project resolution strategy.
   */
  readonly scope?: DocumenterScope;

  /**
   * Whether to copy the generated root `index.md` file to `outputFolder`.
   */
  readonly writeRootIndex?: boolean;
}
