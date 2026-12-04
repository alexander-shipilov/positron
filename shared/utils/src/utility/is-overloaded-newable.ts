import type { IsUnion } from "./is-union";
import type { Newable } from "./newable";
import type { NewableOverloads } from "./newable-overloads";

/**
 * The {@link IsOverloadedNewable} type constructs a boolean literal type
 * which equals `true` if `TNewable` has multiple constructor overload
 * signatures and `false` otherwise.
 *
 * @typeParam TNewable - The constructor type to inspect.
 *
 * @public
 */
export type IsOverloadedNewable<TNewable extends Newable> = IsUnion<
  NewableOverloads<TNewable>
>;
