import type { DocusaurusPageFormatter } from "../formatter/docusaurus-page-formatter";
import type { DocusaurusSidebarBuilder } from "../sidebar/docusaurus-sidebar-builder";

/**
 * The {@link DocusaurusPluginOpts} interface defines optional overrides for
 * configuring {@link createDocusaurusPlugin}.
 *
 * @public
 */
export interface DocusaurusPluginOpts {
  /**
   * Custom page formatter instance.
   */
  readonly formatter?: DocusaurusPageFormatter;

  /**
   * Custom sidebar tree builder instance.
   */
  readonly sidebarBuilder?: DocusaurusSidebarBuilder;

  /**
   * Output path for the generated sidebar JSON file. Defaults to
   * `"sidebars.api.json"` resolved against `process.cwd()`.
   */
  readonly sidebarOutputPath?: string;
}
