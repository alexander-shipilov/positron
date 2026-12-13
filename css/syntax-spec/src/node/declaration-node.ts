import type { DeclarationNodeKind } from "../node-kind/declaration-node-kind";

import type { ComponentValueNode } from "./component-value-node";
import type { GenericNode } from "./generic-node";

/**
 * The {@link DeclarationNode} interface represents a parsed CSS property or
 * descriptor declaration (`name: value !important?`).
 *
 * @public
 */
export interface DeclarationNode extends GenericNode<DeclarationNodeKind> {
  /**
   * The {@link DeclarationNode.important} read-only property returns `true` if
   * the declaration ends with `!important`; otherwise, `false`.
   */
  readonly important: boolean;

  /**
   * The {@link DeclarationNode.name} read-only property returns the unescaped
   * declaration name.
   */
  readonly name: string;

  /**
   * The {@link DeclarationNode.value} read-only property returns the sequence
   * of component values forming the declaration value.
   */
  readonly value: readonly ComponentValueNode[];
}
