import type { SidebarDocItem } from "./sidebar-doc-item";

/**
 * The {@link SidebarCategoryItem} interface represents a collapsible category
 * node in a Docusaurus sidebar tree.
 *
 * @public
 */
export interface SidebarCategoryItem {
  /**
   * Child document or nested category items.
   */
  readonly items: readonly (SidebarCategoryItem | SidebarDocItem)[];

  /**
   * The visible category title in the sidebar.
   */
  readonly label: string;

  /**
   * Optional landing document linked when clicking the category header.
   */
  readonly link?: {
    readonly id: string;
    readonly type: "doc";
  };

  /**
   * The sidebar item discriminator (`"category"`).
   */
  readonly type: "category";
}
