import type { IdentNodeKind } from "../node-kind/ident-node-kind";

import type { ValueNode } from "./value-node";

/**
 * The {@link IdentNode} type represents a materialized CSS `<ident-token>` AST
 * node.
 *
 * @public
 */
export type IdentNode = ValueNode<IdentNodeKind, string>;
