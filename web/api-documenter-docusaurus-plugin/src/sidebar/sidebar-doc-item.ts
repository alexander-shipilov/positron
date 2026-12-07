/**
 * The {@link SidebarDocItem} interface represents a leaf document entry in a
 * Docusaurus sidebar tree.
 *
 * @public
 */
export interface SidebarDocItem {
  /**
   * The document ID relative to the Docusaurus `docs/` root.
   */
  readonly id: string;

  /**
   * The visible sidebar label for the document.
   */
  readonly label: string;

  /**
   * The sidebar item discriminator (`"doc"`).
   */
  readonly type: "doc";
}
