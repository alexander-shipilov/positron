import type { Callable } from "./callable";
import type { CallableOverloads } from "./callable-overloads";
import type { IsUnion } from "./is-union";

/**
 * The {@link IsOverloadedCallable} type constructs a boolean literal type
 * which equals `true` if `TCallable` has multiple overload signatures and
 * `false` otherwise.
 *
 * @typeParam TCallable - The callable type to inspect.
 *
 * @public
 */
export type IsOverloadedCallable<TCallable extends Callable> = IsUnion<
  CallableOverloads<TCallable>
>;
