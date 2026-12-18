/**
 * The {@link DocumenterPluginEntry} interface describes a native
 * `MarkdownDocumenterFeature` plugin entry in `api-documenter.json`.
 *
 * @public
 */
export interface DocumenterPluginEntry {
  /**
   * The feature names exported by the plugin manifest to enable.
   */
  readonly enabledFeatureNames: readonly string[];

  /**
   * The npm package name exporting the plugin manifest.
   */
  readonly packageName: string;
}
