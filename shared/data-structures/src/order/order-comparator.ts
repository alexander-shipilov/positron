import type { NonOptional, Primitive } from "@positron/utils";

/**
 * The {@link OrderComparator} type represents a binary relation function
 * defining a partial order (`value1 >= value2`) over values of type `TValue`.
 *
 * @typeParam TValue - The non-optional value type ordered by the function.
 *
 * @param value1 - The left-hand operand.
 *
 * @param value2 - The right-hand operand.
 *
 * @returns `true` if `value1 >= value2` under the partial order;
 * otherwise, `false`.
 *
 * @public
 */
export type OrderComparator<TValue extends NonOptional<object | Primitive>> = (
  value1: TValue,
  value2: TValue,
) => boolean;
