import type { ApiItem } from "@microsoft/api-extractor-model";
import { basename } from "node:path";

import type { MarkdownPage } from "@positron/api-documenter-config-plugin";

import { getItemLabel } from "../shared/get-item-label";

/**
 * The {@link DocusaurusPageFormatter} class transforms generated Markdown API
 * pages into Docusaurus-compatible MDX/Markdown documents with YAML
 * frontmatter.
 *
 * @public
 */
export class DocusaurusPageFormatter {
  /**
   * The {@link DocusaurusPageFormatter.format} method prepends YAML
   * frontmatter (`title` and `sidebar_label`) and comments out raw
   * `[Home](./index.md)` breadcrumb lines.
   *
   * @param page - The generated Markdown page descriptor.
   *
   * @param item - The corresponding API model item.
   *
   * @returns The transformed Markdown content ready to be written to disk.
   */
  public format(page: MarkdownPage, item: ApiItem): string {
    const filename = basename(page.filename);
    const lines = page.content.split(/\r?\n/);
    const firstLine = lines[0];

    if (firstLine.startsWith("[Home](./index.md)")) {
      lines.splice(0, 1, `{/* ${firstLine} */}`);
    }

    const title =
      filename === "index.md"
        ? "API Reference"
        : item.displayName || basename(filename, ".md");

    const sidebarLabel =
      filename === "index.md" ? "Overview" : getItemLabel(item);

    const frontmatter = [
      "---",
      `title: ${JSON.stringify(title)}`,
      `sidebar_label: ${JSON.stringify(sidebarLabel)}`,
      "---",
      "",
    ].join("\n");

    return `${frontmatter}${lines.join("\n")}`;
  }
}
