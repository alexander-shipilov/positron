import type { Callable } from "../../categories/callable/callable";
import type { QuantifyOne } from "../../quantify/quantify-one";
import type { GenericEntity } from "../generic-entity";
import type { Interface } from "../interface/interface";
import type { Member } from "../member/member";

import type { CallKind } from "./call-kind";

/**
 * The {@link Call} interface represents an interface call signature
 * `(params) => ReturnType`.
 *
 * @typeParam TCategory - The {@link Callable} signature category.
 *
 * @public
 */
export interface Call<TCategory extends Callable = Callable>
  extends
    GenericEntity<CallKind, null, TCategory>, //
    Member<Interface, QuantifyOne> {}
