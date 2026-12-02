import { isOwnKeyOf } from "../key/is-own-key-of";

/**
 * The {@link omit} function creates an object by excluding a set of properties
 * from `value` whose keys are contained in the `keys` array. It serves as a
 * runtime equivalent of the `Omit` type.
 *
 * @param value - The value to omit properties from.
 *
 * @param keys - The property keys to omit.
 *
 * @returns A shallow copy of `value` without the specified `keys`.
 *
 * @public
 */
export function omit<TValue extends object, TKey extends keyof TValue>(
  value: Readonly<TValue>,
  keys: readonly TKey[],
): Omit<TValue, TKey> {
  const result: TValue = { ...value };

  for (const key of keys) {
    if (isOwnKeyOf(key, result)) {
      // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
      delete result[key];
    }
  }

  return result;
}
