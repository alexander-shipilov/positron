import type { NumberNodeKind } from "../node-kind/number-node-kind";

import type { ValueNode } from "./value-node";

/**
 * The {@link NumberNode} interface represents a materialized CSS
 * `<number-token>` AST node.
 *
 * @public
 */
export interface NumberNode extends ValueNode<NumberNodeKind, number> {
  /**
   * The {@link NumberNode.integer} read-only property returns `true` if the
   * numeric representation is an integer; otherwise, `false`.
   */
  readonly integer: boolean;
}
