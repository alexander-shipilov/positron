import type { UrlNodeKind } from "../node-kind/url-node-kind";

import type { ValueNode } from "./value-node";

/**
 * The {@link UrlNode} type represents a materialized CSS `<url-token>` AST
 * node.
 *
 * @public
 */
export type UrlNode = ValueNode<UrlNodeKind, string>;
