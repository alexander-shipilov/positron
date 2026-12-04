import type { Callable } from "../../categories/callable/callable";
import type { GenericEntity } from "../generic-entity";
import type { Interface } from "../interface/interface";
import type { Member } from "../member/member";

import type { MethodKind } from "./method-kind";
import type { MethodQuantify } from "./method-quantify";

/**
 * The {@link Method} interface represents a method member declared on an
 * {@link Interface}.
 *
 * @typeParam TKey - The `PropertyKey` name or symbol of the method.
 *
 * @typeParam TCategory - The {@link Callable} signature category.
 *
 * @typeParam TQuantify - The {@link MethodQuantify} cardinality literal.
 *
 * @public
 */
export interface Method<
  TKey extends PropertyKey = PropertyKey,
  TCategory extends Callable = Callable,
  TQuantify extends MethodQuantify = MethodQuantify,
>
  extends
    GenericEntity<MethodKind, TKey, TCategory>, //
    Member<Interface, TQuantify> {}
