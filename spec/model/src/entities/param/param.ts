import type { Reference } from "../../categories/reference/reference";
import type { IdentityKey } from "../../key/identity-key";
import type { Child } from "../child/child";
import type { GenericEntity } from "../generic-entity";

import type { ParamKind } from "./param-kind";
import type { ParamQuantify } from "./param-quantify";

/**
 * The {@link Param} interface represents a value parameter of a
 * {@link Callable} signature.
 *
 * @typeParam TQuantify - The {@link ParamQuantify} cardinality literal.
 *
 * @public
 */
export interface Param<TQuantify extends ParamQuantify = ParamQuantify>
  extends
    Child<null, TQuantify>,
    GenericEntity<ParamKind, IdentityKey, Reference> {
  //
}
