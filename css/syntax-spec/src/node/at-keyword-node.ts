import type { AtKeywordNodeKind } from "../node-kind/at-keyword-node-kind";

import type { ValueNode } from "./value-node";

/**
 * The {@link AtKeywordNode} type represents a materialized CSS
 * `<at-keyword-token>` AST node.
 *
 * @public
 */
export type AtKeywordNode = ValueNode<AtKeywordNodeKind, string>;
