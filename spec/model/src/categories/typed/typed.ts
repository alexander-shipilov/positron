import type { TypeParam } from "../../entities/type-param/type-param";
import type { TypeParamOwner } from "../../entities/type-param/type-param-owner";
import type { GenericCategory } from "../generic-category";

import type { TypedKind } from "./typed-kind";

/**
 * The {@link Typed} interface represents the category of a declaration
 * that accepts generic type parameters.
 *
 * @typeParam TTypeParams - The tuple or array type of generic type
 * parameters.
 *
 * @public
 */
export interface Typed<TTypeParams extends readonly TypeParam[] = TypeParam[]>
  extends
    GenericCategory<TypedKind>, //
    TypeParamOwner<TTypeParams> {}
