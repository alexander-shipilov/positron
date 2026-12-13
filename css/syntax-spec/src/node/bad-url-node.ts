import type { BadUrlNodeKind } from "../node-kind/bad-url-node-kind";

import type { GenericNode } from "./generic-node";

/**
 * The {@link BadUrlNode} type represents a materialized CSS `<bad-url-token>`
 * AST node.
 *
 * @public
 */
export type BadUrlNode = GenericNode<BadUrlNodeKind>;
