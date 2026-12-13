import type { LeftParenNodeKind } from "../node-kind/left-paren-node-kind";

import type { GenericNode } from "./generic-node";

/**
 * The {@link LeftParenNode} type represents a materialized CSS `<(-token>`
 * AST node.
 *
 * @public
 */
export type LeftParenNode = GenericNode<LeftParenNodeKind>;
