/**
 * The {@link capitalize} function converts the first letter of the passed string to uppercase.
 * Added for compatibility with `Capitalize` type.
 *
 * @example
 * ```ts
 *  import { capitalize } from "@positron/utils";
 *
 *  const getter = <TKey extends string>(key: TKey): `get${Capitalize<TKey>}`
 *   => `get${capitalize(key)}`
 * ```
 *
 * @param value - The string to capitalize.
 *
 * @returns The capitalized string.
 *
 * @public
 */
export function capitalize<TValue extends string>(
  value: TValue,
): Capitalize<TValue> {
  return (
    value.length > 0 ? value.charAt(0).toUpperCase() + value.slice(1) : value
  ) as Capitalize<TValue>;
}
