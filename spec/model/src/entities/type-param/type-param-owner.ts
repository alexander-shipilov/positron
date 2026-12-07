import type { TypeParam } from "./type-param";

/**
 * The {@link TypeParamOwner} interface describes a declaration or signature
 * carrying generic {@link TypeParam} entities.
 *
 * @typeParam TParams - The tuple or array type of {@link TypeParam} entries.
 *
 * @public
 */
export interface TypeParamOwner<TParams extends readonly TypeParam[] = []> {
  /**
   * The {@link TypeParamOwner.typeParams} read-only property holds the
   * ordered list of generic type parameters.
   */
  readonly typeParams: Readonly<TParams>;
}
