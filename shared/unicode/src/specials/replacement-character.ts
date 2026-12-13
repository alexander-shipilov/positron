import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link ReplacementCharacter} type represents `U+FFFD`
 * REPLACEMENT CHARACTER.
 *
 * @public
 */
export type ReplacementCharacter = CodePoint<0xfffd>;

/**
 * The {@link REPLACEMENT_CHARACTER} constant represents `U+FFFD`
 * REPLACEMENT CHARACTER.
 *
 * @public
 */
export const REPLACEMENT_CHARACTER: ReplacementCharacter =
  0xfffd as ReplacementCharacter;
