import type { DocumenterScope } from "../config/documenter-scope";

/**
 * The {@link ApiDocumenterPluginOptions} interface defines task options
 * passed to `api-documenter-md-plugin` in `heft.json`.
 *
 * @public
 */
export interface ApiDocumenterPluginOptions {
  /**
   * Optional override for prefix-based Markdown file cleanup.
   */
  readonly cleanByPackagePrefix?: boolean;

  /**
   * Optional override for the Markdown output directory.
   */
  readonly outputFolder?: string;

  /**
   * Optional override for the project resolution scope.
   */
  readonly scope?: DocumenterScope;

  /**
   * Optional override for generating the root `index.md` file.
   */
  readonly writeRootIndex?: boolean;
}
