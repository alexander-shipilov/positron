import type { Instantiable } from "@positron/types";

/**
 * The {@link isSameInstance} type-guard function determines whether the passed
 * `value` is an instance of the same class as the `expected` value.
 *
 * @param value - The value to check equality.
 *
 * @param expected - The expected value.
 *
 * @param Expected - The expected class.
 *
 * @returns A boolean indicating whether the two arguments are instances of the
 * same class.
 *
 * @public
 */
export function isSameInstance<TInstance extends object>(
  value: object,
  expected: TInstance,
  Expected: Instantiable<TInstance>,
): value is TInstance {
  return expected === value || value instanceof Expected;
}
