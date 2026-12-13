/**
 * The {@link isTrue} type-guard function determines whether the passed
 * `maybeTrue` is strictly equal to the `true` literal.
 *
 * @example
 * ```ts
 * import { isTrue } from "@positron/utils";
 *
 * declare function expect<V>(v: V): void;
 *
 * declare const stringOrTrue: string | true;
 *
 * if (isTrue(stringOrTrue)) {
 *   expect<true>(stringOrTrue);
 *   expect<string | true>(stringOrTrue);
 *   // OK
 *
 *   // @ts-expect-error  Argument of type boolean is not assignable to
 *   // parameter of type string
 *   expect<string>(stringOrTrue);
 * }
 * ```
 *
 * @param maybeTrue - The value to be tested for being a `true` literal.
 *
 * @returns The boolean value `true` if the given `maybeTrue` is `true`.
 * Otherwise, `false`.
 *
 * @public
 */
export function isTrue(maybeTrue: unknown): maybeTrue is true {
  return maybeTrue === true;
}
