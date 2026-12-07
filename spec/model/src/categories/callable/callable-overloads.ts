import type { Param } from "../../entities/param/param";
import type { TypeParam } from "../../entities/type-param/type-param";

import type { Callable } from "./callable";
import type { Overloads } from "./overloads";

/**
 * The {@link CallableOverloads} interface represents a {@link Callable}
 * category carrying multiple overload signatures.
 *
 * @typeParam TParams - The tuple or array type of value parameters.
 *
 * @typeParam TTypeParams - The tuple or array type of generic type
 * parameters.
 *
 * @typeParam TOverloads - The non-empty tuple type of overload signatures.
 *
 * @public
 */
export interface CallableOverloads<
  TParams extends readonly Param[] = readonly Param[],
  TTypeParams extends readonly TypeParam[] = readonly TypeParam[],
  TOverloads extends Overloads<TParams, TTypeParams> = Overloads<
    TParams,
    TTypeParams
  >,
> extends Callable<TParams, TTypeParams> {
  /**
   * The {@link CallableOverloads.overloads} property holds the ordered list
   * of individual {@link Callable} overload signatures.
   */
  overloads: TOverloads;
}
