import type { Namespace } from "../namespace/namespace";
import type { Package } from "../package/package";

/**
 * The {@link GlobalParent} type represents a container entity
 * ({@link Package} or {@link Namespace}) that can host global declarations.
 *
 * @public
 */
export type GlobalParent = Namespace | Package;
