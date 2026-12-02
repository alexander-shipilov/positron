/**
 * The {@link lowercase} function converts the given string to
 * lowercase. Added for compatibility with `Lowercase` type.
 *
 * @param value - The string to convert to lowercase.
 *
 * @returns The lowercased string.
 *
 * @public
 */
export function lowercase<TValue extends string>(
  value: TValue,
): Lowercase<TValue> {
  return value.toLowerCase() as Lowercase<TValue>;
}
