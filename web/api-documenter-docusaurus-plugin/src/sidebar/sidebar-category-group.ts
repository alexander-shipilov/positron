import type { SidebarCategoryItem } from "./sidebar-category-item";
import type { SidebarDocItem } from "./sidebar-doc-item";

/**
 * @public
 */
export interface SidebarCategoryGroup {
  readonly items: (SidebarCategoryItem | SidebarDocItem)[];

  readonly label: string;
}
