import type { NodeKind } from "../node-kind/node-kind";

import type { GenericNode } from "./generic-node";

/**
 * The {@link ValueNode} interface represents a {@link GenericNode} carrying a
 * materialized payload value.
 *
 * @typeParam TKind - The specific {@link NodeKind} discriminant of the node.
 *
 * @typeParam TValue - The materialized payload value type.
 *
 * @public
 */
export interface ValueNode<
  TKind extends NodeKind,
  TValue,
> extends GenericNode<TKind> {
  /**
   * The {@link ValueNode.value} read-only property returns the materialized
   * payload value of this node.
   */
  readonly value: TValue;
}
