import type { CdoNodeKind } from "../node-kind/cdo-node-kind";

import type { GenericNode } from "./generic-node";

/**
 * The {@link CdoNode} type represents a materialized CSS `<CDO-token>` (`<!--`)
 * AST node.
 *
 * @public
 */
export type CdoNode = GenericNode<CdoNodeKind>;
