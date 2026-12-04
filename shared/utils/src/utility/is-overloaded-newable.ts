import type { IsUnion } from "./is-union";
import type { Newable } from "./newable";
import type { NewableOverloads } from "./newable-overloads";

/**
 * @public
 */
export type IsOverloadedNewable<TNewable extends Newable> = IsUnion<
  NewableOverloads<TNewable>
>;
