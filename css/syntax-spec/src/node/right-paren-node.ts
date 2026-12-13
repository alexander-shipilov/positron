import type { RightParenNodeKind } from "../node-kind/right-paren-node-kind";

import type { GenericNode } from "./generic-node";

/**
 * The {@link RightParenNode} type represents a materialized CSS `<)-token>`
 * AST node.
 *
 * @public
 */
export type RightParenNode = GenericNode<RightParenNodeKind>;
