import type { Param } from "../../entities/param/param";
import type { TypeParam } from "../../entities/type-param/type-param";

import type { Callable } from "./callable";

/**
 * The {@link Overloads} type represents a non-empty read-only tuple of
 * {@link Callable} overload signatures.
 *
 * @typeParam TParams - The tuple or array type of value parameters.
 *
 * @typeParam TTypeParams - The tuple or array type of generic type
 * parameters.
 *
 * @public
 */
export type Overloads<
  TParams extends readonly Param[] = readonly Param[],
  TTypeParams extends readonly TypeParam[] = readonly TypeParam[],
> = readonly [
  Callable<TParams, TTypeParams>,
  ...Callable<TParams, TTypeParams>[],
];
