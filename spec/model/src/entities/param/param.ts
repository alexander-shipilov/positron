import type { Reference } from "../../categories/reference/reference";
import type { IdentityKey } from "../../key/identity-key";
import type { GenericEntity } from "../generic-entity";
import type { Member } from "../member/member";

import type { ParamKind } from "./param-kind";
import type { ParamQuantify } from "./param-quantify";

/**
 * The {@link Param} interface represents a value parameter of a
 * {@link Callable} signature.
 *
 * @typeParam TKey - The {@link IdentityKey} name of the parameter.
 *
 * @typeParam TQuantify - The {@link ParamQuantify} cardinality literal.
 *
 * @public
 */
export interface Param<
  TKey extends IdentityKey = IdentityKey,
  TQuantify extends ParamQuantify = ParamQuantify,
>
  extends
    GenericEntity<ParamKind, TKey, Reference>, //
    Member<null, TQuantify> {}
