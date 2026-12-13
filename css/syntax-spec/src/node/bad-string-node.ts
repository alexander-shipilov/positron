import type { BadStringNodeKind } from "../node-kind/bad-string-node-kind";

import type { GenericNode } from "./generic-node";

/**
 * The {@link BadStringNode} type represents a materialized CSS
 * `<bad-string-token>` AST node.
 *
 * @public
 */
export type BadStringNode = GenericNode<BadStringNodeKind>;
