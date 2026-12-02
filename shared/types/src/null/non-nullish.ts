/**
 * The {@link NonNullish} type constructs a new type by excluding `null` from
 * the passed type `TType`. This type is opposite to the {@link Nullish} type.
 *
 * @example
 * ```ts
 *  import type { NonNullish, Nullish } from "@positron/types";
 *
 *  type Foo = Nullish<number | string>;
 *  // number | string | null
 *
 *  type NonNullishFoo = NonNullish<number | string | null>;
 *  // number | string
 * ```
 *
 * @typeParam TType - The type to exclude `null` from.
 *
 * @public
 */
export type NonNullish<TType> = Exclude<TType, null>;
