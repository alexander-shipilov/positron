import type { SimpleBlockNodeKind } from "../node-kind/simple-block-node-kind";

import type { ComponentValueNode } from "./component-value-node";
import type { GenericNode } from "./generic-node";
import type { SimpleBlockTokenKind } from "./simple-block-token-kind";

/**
 * The {@link SimpleBlockNode} interface represents a parsed CSS simple block
 * delimited by matching `{ }`, `[ ]`, or `( )` brackets.
 *
 * @typeParam TToken - The opening bracket {@link SimpleBlockTokenKind}.
 *
 * @public
 */
export interface SimpleBlockNode<
  TToken extends SimpleBlockTokenKind = SimpleBlockTokenKind,
> extends GenericNode<SimpleBlockNodeKind> {
  /**
   * The {@link SimpleBlockNode.token} read-only property returns the opening
   * bracket kind (`"{"`, `"["`, or `"("`) associated with this block.
   */
  readonly token: TToken;

  /**
   * The {@link SimpleBlockNode.value} read-only property returns the sequence
   * of component values contained inside the block.
   */
  readonly value: readonly ComponentValueNode[];
}
