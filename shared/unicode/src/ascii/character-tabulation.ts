import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link CharacterTabulation} type represents `U+0009` CHARACTER
 * TABULATION (`\t`).
 *
 * @public
 */
export type CharacterTabulation = CodePoint<0x0009>;

/**
 * The {@link CHARACTER_TABULATION} constant represents `U+0009`
 * CHARACTER TABULATION (`\t`).
 *
 * @public
 */
export const CHARACTER_TABULATION: CharacterTabulation =
  0x0009 as CharacterTabulation;
