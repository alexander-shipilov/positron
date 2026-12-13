import type { Param } from "../param/param";
import type { ParamOwner } from "../param/param-owner";
import type { TypeParam } from "../type-param/type-param";
import type { TypeParamOwner } from "../type-param/type-param-owner";

export interface CallableParams<
  TParams extends readonly Param[] = readonly Param[],
  TTypeParams extends readonly TypeParam[] = readonly TypeParam[],
>
  extends ParamOwner<TParams>, TypeParamOwner<TTypeParams> {}
