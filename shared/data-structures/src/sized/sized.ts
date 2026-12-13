import type { NonOptional, Primitive } from "@positron/utils";

/**
 * The {@link Sized} interface represents an object with a current `size` and
 * an optional upper bound `maxSize` ordered by a partial order.
 *
 * @typeParam TSize - The non-optional size value type.
 *
 * @public
 */
export interface Sized<TSize extends NonOptional<object | Primitive>> {
  /**
   * The {@link Sized.maxSize} read-only property represents the optional upper
   * bound for {@link Sized.size}.
   */
  readonly maxSize?: TSize;

  /**
   * The {@link Sized.size} read-only property represents the current size.
   */
  readonly size: TSize;
}
