import type { LeftSquareBracketNodeKind } from "../node-kind/left-square-bracket-node-kind";

import type { GenericNode } from "./generic-node";

/**
 * The {@link LeftSquareBracketNode} type represents a materialized CSS
 * `<[-token>` AST node.
 *
 * @public
 */
export type LeftSquareBracketNode = GenericNode<LeftSquareBracketNodeKind>;
