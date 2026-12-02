/**
 * The {@link NonOptional} type constructs a new type by excluding `undefined`
 * from the passed type `TType`. This type is opposite to the {@link Optional}
 * type.
 *
 * @example
 * ```ts
 *  import type { NonOptional } from "@positron/types";
 *
 *  type Foo =  number | string | undefined
 *
 *  type NonOptionalFoo = NonOptional<Foo>
 *  // number | string
 * ```
 *
 * @typeParam TType - The type to exclude `undefined` from.
 *
 * @public
 */
export type NonOptional<TType> = Exclude<TType, undefined>;
