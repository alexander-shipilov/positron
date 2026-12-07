import type { Param } from "./param";

/**
 * The {@link ParamOwner} interface describes a signature carrying an ordered
 * list of {@link Param} entities.
 *
 * @typeParam TParams - The tuple or array type of {@link Param} entries.
 *
 * @public
 */
export interface ParamOwner<TParams extends readonly Param[]> {
  /**
   * The {@link ParamOwner.params} read-only property holds the ordered list
   * of value parameters.
   */
  readonly params: TParams;
}
