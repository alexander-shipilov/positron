import type { DelimNodeKind } from "../node-kind/delim-node-kind";

import type { ValueNode } from "./value-node";

/**
 * The {@link DelimNode} type represents a materialized CSS `<delim-token>` AST
 * node carrying a single character string.
 *
 * @public
 */
export type DelimNode = ValueNode<DelimNodeKind, string>;
