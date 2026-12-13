import type { ColonNodeKind } from "../node-kind/colon-node-kind";

import type { GenericNode } from "./generic-node";

/**
 * The {@link ColonNode} type represents a materialized CSS `<colon-token>`
 * (`:`) AST node.
 *
 * @public
 */
export type ColonNode = GenericNode<ColonNodeKind>;
