import { hasKey } from "../key/has-key";

/**
 * The {@link pick} function creates an object by picking a set of properties
 * from `value` whose keys are contained in the `keys` array. It serves as a
 * runtime equivalent of the `Pick` type.
 *
 * @param value - The value to pick properties from.
 *
 * @param keys - The property keys to pick.
 *
 * @returns An object composed of the picked `keys` from `value`.
 *
 * @public
 */
export function pick<TValue extends object, TKey extends keyof TValue>(
  value: Readonly<TValue>,
  keys: readonly TKey[],
): Pick<TValue, TKey> {
  const result: Partial<TValue> = {};

  for (const key of keys) {
    if (hasKey(value, key)) {
      result[key] = value[key];
    }
  }

  return result as Pick<TValue, TKey>;
}
