import type { NodeKind } from "../node-kind/node-kind";

/**
 * The {@link GenericNode} interface represents the base structure shared by all
 * materialized CSS Syntax Module Level 3 AST nodes, discriminated by
 * {@link GenericNode.kind}.
 *
 * @typeParam TKind - The specific {@link NodeKind} discriminant of the node.
 *
 * @public
 */
export interface GenericNode<TKind extends NodeKind = NodeKind> {
  /**
   * The {@link GenericNode.kind} read-only property returns the
   * {@link NodeKind} discriminant of this node.
   */
  readonly kind: TKind;
}
