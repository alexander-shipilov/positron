import type { FalsyLiteral } from "@positron/types";

/**
 * The {@link isFalsy} type-guard function determines whether the passed
 * `maybeFalsy` is a {@link @positron/types#FalsyLiteral} value.
 *
 * @param maybeFalsy - The value to be tested for being a
 * {@link @positron/types#FalsyLiteral}.
 *
 * @returns The boolean value `true` if the given `maybeFalsy` is a falsy
 * value; otherwise, `false`.
 *
 * @public
 */
export function isFalsy(maybeFalsy: unknown): maybeFalsy is FalsyLiteral {
  return !maybeFalsy;
}
