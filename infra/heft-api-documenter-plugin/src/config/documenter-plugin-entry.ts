/**
 * The {@link DocumenterPluginEntry} interface describes a native
 * `MarkdownDocumenterFeature` plugin entry in `api-documenter.json`.
 *
 * @public
 */
export interface DocumenterPluginEntry {
  /**
   * Optional plugin-specific configuration object.
   */
  readonly options?: Record<string, unknown>;

  /**
   * The npm package name exporting the plugin manifest.
   */
  readonly packageName: string;

  /**
   * The plugin name declared in the plugin manifest.
   */
  readonly pluginName: string;
}
