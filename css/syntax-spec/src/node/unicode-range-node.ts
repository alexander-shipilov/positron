import type { UnicodeRangeNodeKind } from "../node-kind/unicode-range-node-kind";

import type { GenericNode } from "./generic-node";

/**
 * The {@link UnicodeRangeNode} interface represents a materialized CSS
 * `<unicode-range-token>` AST node spanning `[start, end]`.
 *
 * @public
 */
export interface UnicodeRangeNode extends GenericNode<UnicodeRangeNodeKind> {
  /**
   * The {@link UnicodeRangeNode.end} read-only property returns the inclusive
   * ending code point value of the range.
   */
  readonly end: number;

  /**
   * The {@link UnicodeRangeNode.start} read-only property returns the inclusive
   * starting code point value of the range.
   */
  readonly start: number;
}
