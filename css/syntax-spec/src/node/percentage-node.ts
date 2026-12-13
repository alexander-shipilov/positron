import type { PercentageNodeKind } from "../node-kind/percentage-node-kind";

import type { ValueNode } from "./value-node";

/**
 * The {@link PercentageNode} type represents a materialized CSS
 * `<percentage-token>` AST node.
 *
 * @public
 */
export type PercentageNode = ValueNode<PercentageNodeKind, number>;
