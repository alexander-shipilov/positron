/**
 * The {@link isFalse} type-guard function determines whether the passed
 * `maybeFalse` is strictly equal to the `false` literal.
 *
 * @example
 * ```ts
 * import { isFalse } from "@positron/utils";
 *
 * declare function expect<V>(v: V): void;
 *
 * declare const stringOrFalse: string | false;
 *
 * if (isFalse(stringOrFalse)) {
 *   expect<false>(stringOrFalse);
 *   expect<string | false>(stringOrFalse);
 *   // OK
 *
 *   // @ts-expect-error  Argument of type boolean is not assignable to
 *   // parameter of type string
 *   expect<string>(stringOrFalse);
 * }
 * ```
 *
 * @param maybeFalse - The value to be tested for being a `false` literal.
 *
 * @returns The boolean value `false` if the given `maybeFalse` is `false`.
 * Otherwise, `false`.
 *
 * @public
 */
export function isFalse(maybeFalse: unknown): maybeFalse is false {
  return maybeFalse === false;
}
