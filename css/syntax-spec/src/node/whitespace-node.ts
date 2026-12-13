import type { WhitespaceNodeKind } from "../node-kind/whitespace-node-kind";

import type { GenericNode } from "./generic-node";

/**
 * The {@link WhitespaceNode} type represents a materialized CSS
 * `<whitespace-token>` AST node.
 *
 * @public
 */
export type WhitespaceNode = GenericNode<WhitespaceNodeKind>;
