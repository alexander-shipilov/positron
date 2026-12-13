import type { CommaNodeKind } from "../node-kind/comma-node-kind";

import type { GenericNode } from "./generic-node";

/**
 * The {@link CommaNode} type represents a materialized CSS `<comma-token>`
 * (`,`) AST node.
 *
 * @public
 */
export type CommaNode = GenericNode<CommaNodeKind>;
