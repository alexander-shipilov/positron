/**
 * The {@link Optional} type constructs a new type by adding `undefined` to the
 * passed `TType`
 *
 * @example
 * ```ts
 *  import type { Optional } from "@positron/types";
 *
 *  type OptionalString = Optional<string>
 *  // string | undefined
 * ```
 *
 * @typeParam TType - The type to add `undefined` to.
 *
 * @public
 */
export type Optional<TType> = TType | undefined;
