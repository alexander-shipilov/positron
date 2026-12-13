import type { FunctionNodeKind } from "../node-kind/function-node-kind";

import type { ComponentValueNode } from "./component-value-node";
import type { GenericNode } from "./generic-node";

/**
 * The {@link FunctionNode} interface represents a parsed CSS function
 * (`name(value)`).
 *
 * @public
 */
export interface FunctionNode extends GenericNode<FunctionNodeKind> {
  /**
   * The {@link FunctionNode.name} read-only property returns the unescaped
   * function name.
   */
  readonly name: string;

  /**
   * The {@link FunctionNode.value} read-only property returns the sequence of
   * component values inside the function parentheses.
   */
  readonly value: readonly ComponentValueNode[];
}
