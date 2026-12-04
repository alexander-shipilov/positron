import type { GenericCategory } from "../generic-category";

import type { ReferenceKind } from "./reference-kind";

/**
 * The {@link Reference} type represents the category of an entity that holds
 * a direct type or value reference without signature parameters.
 *
 * @public
 */
export type Reference = GenericCategory<ReferenceKind>;
