import type { Callable } from "../../categories/callable/callable";
import type { QuantifyOne } from "../../quantify/quantify-one";
import type { GenericEntity } from "../generic-entity";
import type { Interface } from "../interface/interface";
import type { Member } from "../member/member";

import type { NewKind } from "./new-kind";

/**
 * The {@link New} interface represents an interface construct signature
 * `new (params) => Instance`.
 *
 * @typeParam TCategory - The {@link Callable} signature category.
 *
 * @public
 */
export interface New<TCategory extends Callable = Callable>
  extends
    GenericEntity<NewKind, null, TCategory>, //
    Member<Interface, QuantifyOne> {}
