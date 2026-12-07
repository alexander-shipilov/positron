import type { Reference } from "../../categories/reference/reference";
import type { IdentityKey } from "../../key/identity-key";
import type { Child } from "../child/child";
import type { GenericEntity } from "../generic-entity";

import type { TypeParamKind } from "./type-param-kind";
import type { TypeParamQuantify } from "./type-param-quantify";

/**
 * The {@link TypeParam} interface represents a generic type parameter of a
 * {@link Typed} or {@link Callable} entity.
 *
 * @typeParam TQuantify - The {@link TypeParamQuantify} cardinality literal.
 *
 * @public
 */
export interface TypeParam<
  TQuantify extends TypeParamQuantify = TypeParamQuantify,
>
  extends
    Child<null, TQuantify>,
    GenericEntity<TypeParamKind, IdentityKey, Reference> {
  //
}
