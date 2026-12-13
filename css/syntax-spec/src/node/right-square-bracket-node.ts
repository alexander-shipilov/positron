import type { RightSquareBracketNodeKind } from "../node-kind/right-square-bracket-node-kind";

import type { GenericNode } from "./generic-node";

/**
 * The {@link RightSquareBracketNode} type represents a materialized CSS
 * `<]-token>` AST node.
 *
 * @public
 */
export type RightSquareBracketNode = GenericNode<RightSquareBracketNodeKind>;
