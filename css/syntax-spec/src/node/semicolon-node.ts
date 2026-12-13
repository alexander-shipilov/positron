import type { SemicolonNodeKind } from "../node-kind/semicolon-node-kind";

import type { GenericNode } from "./generic-node";

/**
 * The {@link SemicolonNode} type represents a materialized CSS
 * `<semicolon-token>` (`;`) AST node.
 *
 * @public
 */
export type SemicolonNode = GenericNode<SemicolonNodeKind>;
