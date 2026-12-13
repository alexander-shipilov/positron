import type { DimensionNodeKind } from "../node-kind/dimension-node-kind";

import type { ValueNode } from "./value-node";

/**
 * The {@link DimensionNode} interface represents a materialized CSS
 * `<dimension-token>` AST node with a numeric value, flag, and unit string.
 *
 * @public
 */
export interface DimensionNode extends ValueNode<DimensionNodeKind, number> {
  /**
   * The {@link DimensionNode.integer} read-only property returns `true` if the
   * numeric representation is an integer; otherwise, `false`.
   */
  readonly integer: boolean;

  /**
   * The {@link DimensionNode.unit} read-only property returns the unescaped
   * unit name of the dimension.
   */
  readonly unit: string;
}
