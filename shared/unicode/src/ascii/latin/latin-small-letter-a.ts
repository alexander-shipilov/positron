import type { CodePoint } from "../../code-point/code-point";

/**
 * The {@link LatinSmallLetterA} type represents `U+0061` LATIN SMALL
 * LETTER A (`a`).
 *
 * @public
 */
export type LatinSmallLetterA = CodePoint<0x0061>;

/**
 * The {@link LATIN_SMALL_LETTER_A} constant represents `U+0061`
 * LATIN SMALL LETTER A (`a`).
 *
 * @public
 */
export const LATIN_SMALL_LETTER_A: LatinSmallLetterA =
  0x0061 as LatinSmallLetterA;
