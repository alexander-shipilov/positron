import type { CdcNodeKind } from "../node-kind/cdc-node-kind";

import type { GenericNode } from "./generic-node";

/**
 * The {@link CdcNode} type represents a materialized CSS `<CDC-token>` (`-->`)
 * AST node.
 *
 * @public
 */
export type CdcNode = GenericNode<CdcNodeKind>;
