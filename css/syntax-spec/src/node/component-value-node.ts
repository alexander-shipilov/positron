import type { FunctionNode } from "./function-node";
import type { PreservedTokenNode } from "./preserved-token-node";
import type { SimpleBlockNode } from "./simple-block-node";

/**
 * The {@link ComponentValueNode} type represents any CSS Syntax Module Level 3
 * component value (a preserved token, a function, or a simple block).
 *
 * @public
 */
export type ComponentValueNode =
  FunctionNode | PreservedTokenNode | SimpleBlockNode;
