import type { LeftCurlyBracketNodeKind } from "../node-kind/left-curly-bracket-node-kind";

import type { GenericNode } from "./generic-node";

/**
 * The {@link LeftCurlyBracketNode} type represents a materialized CSS
 * `<{-token>` AST node.
 *
 * @public
 */
export type LeftCurlyBracketNode = GenericNode<LeftCurlyBracketNodeKind>;
