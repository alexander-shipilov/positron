import type { RightCurlyBracketNodeKind } from "../node-kind/right-curly-bracket-node-kind";

import type { GenericNode } from "./generic-node";

/**
 * The {@link RightCurlyBracketNode} type represents a materialized CSS
 * `<}-token>` AST node.
 *
 * @public
 */
export type RightCurlyBracketNode = GenericNode<RightCurlyBracketNodeKind>;
