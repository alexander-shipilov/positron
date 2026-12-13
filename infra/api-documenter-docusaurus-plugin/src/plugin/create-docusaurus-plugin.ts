import type {
  IApiDocumenterPluginManifest,
  IFeatureDefinition,
} from "@microsoft/api-documenter";
import { writeFileSync } from "node:fs";
import { join } from "node:path";

import { MarkdownFeature } from "@positron/api-documenter-config-plugin";

import { DocusaurusPageFormatter } from "../formatter/docusaurus-page-formatter";
import { DocusaurusSidebarBuilder } from "../sidebar/docusaurus-sidebar-builder";

import type { DocusaurusPluginOpts } from "./docusaurus-plugin-opts";

/**
 * The {@link createDocusaurusPlugin} function builds an
 * `@microsoft/api-documenter` plugin manifest wired to
 * {@link DocusaurusPageFormatter} and {@link DocusaurusSidebarBuilder}.
 *
 * @param opts - Optional plugin customization overrides.
 *
 * @returns A plugin manifest exposing the `"docusaurus-markdown"` feature.
 *
 * @public
 */
export function createDocusaurusPlugin(
  opts: DocusaurusPluginOpts = {},
): IApiDocumenterPluginManifest {
  const formatter = opts.formatter ?? new DocusaurusPageFormatter();
  const sidebarBuilder = opts.sidebarBuilder ?? new DocusaurusSidebarBuilder();
  const sidebarOutputPath =
    opts.sidebarOutputPath ?? join(process.cwd(), "sidebars.api.json");

  const docusaurusFeature: IFeatureDefinition = MarkdownFeature.definition(
    "docusaurus-markdown",
    {
      onBeforeWritePage(page, item) {
        return formatter.format(page, item);
      },

      onFinished(itemPages) {
        const sidebarItems = sidebarBuilder.build(itemPages);

        writeFileSync(
          sidebarOutputPath,
          `${JSON.stringify(sidebarItems, null, 2)}\n`,
          "utf8",
        );
      },
    },
  );

  return {
    features: [docusaurusFeature],
    manifestVersion: 1000,
  };
}
