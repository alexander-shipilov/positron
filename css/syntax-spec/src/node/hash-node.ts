import type { HashNodeKind } from "../node-kind/hash-node-kind";

import type { ValueNode } from "./value-node";

/**
 * The {@link HashNode} interface represents a materialized CSS `<hash-token>`
 * AST node.
 *
 * @public
 */
export interface HashNode extends ValueNode<HashNodeKind, string> {
  /**
   * The {@link HashNode.id} read-only property returns `true` if the hash
   * token has the `"id"` type flag; otherwise, `false`.
   */
  readonly id: boolean;
}
