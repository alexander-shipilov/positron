import type { ApiItem, ApiPackage } from "@microsoft/api-extractor-model";
import { ApiItemKind } from "@microsoft/api-extractor-model";
import { basename } from "node:path";

import type { MarkdownPage } from "@positron/api-documenter-config-plugin";
import { isArray } from "@positron/utils";

import { getItemLabel } from "../shared/get-item-label";
import { KIND_LABELS } from "../shared/kind-labels";
import { KIND_ORDER } from "../shared/kind-order";

import type { SidebarCategoryGroup } from "./sidebar-category-group";
import type { SidebarCategoryItem } from "./sidebar-category-item";
import type { SidebarDocItem } from "./sidebar-doc-item";

/**
 * The {@link DocusaurusSidebarBuilder} class constructs a hierarchical
 * Docusaurus sidebar tree from the generated API pages map.
 *
 * @public
 */
export class DocusaurusSidebarBuilder {
  readonly #docPrefix: string;

  /**
   * The {@link DocusaurusSidebarBuilder} constructor initializes a new
   * sidebar builder with the given document ID prefix.
   *
   * @param docPrefix - The Docusaurus doc path prefix (defaults to `"api"`).
   */
  public constructor(docPrefix: string = "api") {
    this.#docPrefix = docPrefix;
  }

  /**
   * The {@link DocusaurusSidebarBuilder.build} method transforms an `ApiItem`
   * to `MarkdownPage` map into sorted Docusaurus sidebar items.
   *
   * @param itemPages - Map of API items to their generated Markdown pages.
   *
   * @returns An array of root sidebar items starting with the overview doc.
   */
  public build(
    itemPages: ReadonlyMap<ApiItem, MarkdownPage>,
  ): readonly (SidebarCategoryItem | SidebarDocItem)[] {
    const packages: SidebarCategoryItem[] = [];

    for (const [item, page] of itemPages.entries()) {
      if (item.kind === ApiItemKind.Package) {
        const categoryItems = this.buildPackageCategories(
          item as ApiPackage,
          itemPages,
        );

        packages.push({
          items: categoryItems,
          label: item.displayName,
          link: {
            id: this.toDocId(page.filename),
            type: "doc",
          },
          type: "category",
        });
      }
    }

    packages.sort((a, b) => a.label.localeCompare(b.label));

    return [
      {
        id: `${this.#docPrefix}/index`,
        label: "Overview",
        type: "doc",
      },
      ...packages,
    ];
  }

  protected buildMemberChildren(
    member: ApiItem,
    itemPages: ReadonlyMap<ApiItem, MarkdownPage>,
  ): SidebarDocItem[] {
    const childItems: SidebarDocItem[] = [];

    for (const subMember of member.members) {
      const subPage = itemPages.get(subMember);

      if (subPage) {
        childItems.push({
          id: this.toDocId(subPage.filename),
          label: getItemLabel(subMember),
          type: "doc",
        });
      }
    }

    childItems.sort((a, b) => a.label.localeCompare(b.label));

    return childItems;
  }

  protected buildPackageCategories(
    pkgItem: ApiPackage,
    itemPages: ReadonlyMap<ApiItem, MarkdownPage>,
  ): SidebarCategoryItem[] {
    const groupsByKind = this.getPackageCategoryGroups(pkgItem, itemPages);
    const categoryItems: SidebarCategoryItem[] = [];

    for (const kind of KIND_ORDER) {
      const group = groupsByKind.get(kind);

      if (group && group.items.length > 0) {
        categoryItems.push({
          items: [...group.items].sort((a, b) =>
            a.label.localeCompare(b.label),
          ),
          label: group.label,
          type: "category",
        });
      }
    }

    return categoryItems;
  }

  protected getPackageCategoryGroups(
    pkgItem: ApiPackage,
    itemPages: ReadonlyMap<ApiItem, MarkdownPage>,
  ): Map<string, SidebarCategoryGroup> {
    const groupsByKind = new Map<string, SidebarCategoryGroup>();
    const members = this.getPackageMembers(pkgItem);

    for (const member of members) {
      const memberPage = itemPages.get(member);

      if (memberPage) {
        const childItems = this.buildMemberChildren(member, itemPages);
        let group = groupsByKind.get(member.kind);

        if (!group) {
          group = { items: [], label: KIND_LABELS[member.kind] ?? "Other" };
          groupsByKind.set(member.kind, group);
        }

        group.items.push(
          childItems.length > 0
            ? {
                items: childItems,
                label: getItemLabel(member),
                link: {
                  id: this.toDocId(memberPage.filename),
                  type: "doc",
                },
                type: "category",
              }
            : {
                id: this.toDocId(memberPage.filename),
                label: getItemLabel(member),
                type: "doc",
              },
        );
      }
    }

    return groupsByKind;
  }

  protected getPackageMembers(pkgItem: ApiPackage): readonly ApiItem[] {
    if (isArray(pkgItem.entryPoints) && pkgItem.entryPoints.length > 0) {
      return pkgItem.entryPoints[0].members;
    }

    if (pkgItem.members.length > 0) {
      const first = pkgItem.members[0];

      if (first.kind === ApiItemKind.EntryPoint) {
        return first.members;
      }

      return pkgItem.members;
    }

    return [];
  }

  protected toDocId(filename: string): string {
    return `${this.#docPrefix}/${basename(filename, ".md")}`;
  }
}
