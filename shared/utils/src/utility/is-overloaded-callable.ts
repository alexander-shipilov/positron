import type { Callable } from "./callable";
import type { CallableOverloads } from "./callable-overloads";
import type { IsUnion } from "./is-union";

/**
 * @public
 */
export type IsOverloadedCallable<TCallable extends Callable> = IsUnion<
  CallableOverloads<TCallable>
>;
