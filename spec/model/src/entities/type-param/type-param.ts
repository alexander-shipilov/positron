import type { Reference } from "../../categories/reference/reference";
import type { IdentityKey } from "../../key/identity-key";
import type { GenericEntity } from "../generic-entity";
import type { Member } from "../member/member";

import type { TypeParamKind } from "./type-param-kind";
import type { TypeParamQuantify } from "./type-param-quantify";

/**
 * The {@link TypeParam} interface represents a generic type parameter of a
 * {@link Typed} or {@link Callable} entity.
 *
 * @typeParam TKey - The {@link IdentityKey} name of the type parameter.
 *
 * @typeParam TQuantify - The {@link TypeParamQuantify} cardinality literal.
 *
 * @public
 */
export interface TypeParam<
  TKey extends IdentityKey = IdentityKey,
  TQuantify extends TypeParamQuantify = TypeParamQuantify,
>
  extends
    GenericEntity<TypeParamKind, TKey, Reference>, //
    Member<null, TQuantify> {}
