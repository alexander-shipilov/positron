import type { Param } from "../../entities/param/param";
import type { ParamOwner } from "../../entities/param/param-owner";
import type { TypeParam } from "../../entities/type-param/type-param";
import type { TypeParamOwner } from "../../entities/type-param/type-param-owner";
import type { GenericCategory } from "../generic-category";

import type { CallableKind } from "./callable-kind";

/**
 * The {@link Callable} interface represents the category of an entity that
 * accepts value parameters and optional generic type parameters.
 *
 * @typeParam TParams - The tuple or array type of value parameters.
 *
 * @typeParam TTypeParams - The tuple or array type of generic type
 * parameters.
 *
 * @public
 */
export interface Callable<
  TParams extends readonly Param[] = readonly Param[],
  TTypeParams extends readonly TypeParam[] = readonly TypeParam[],
>
  extends
    GenericCategory<CallableKind>, //
    ParamOwner<TParams>,
    TypeParamOwner<TTypeParams> {}
