import type { StringNodeKind } from "../node-kind/string-node-kind";

import type { ValueNode } from "./value-node";

/**
 * The {@link StringNode} type represents a materialized CSS `<string-token>`
 * AST node.
 *
 * @public
 */
export type StringNode = ValueNode<StringNodeKind, string>;
