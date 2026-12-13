import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link ObjectReplacementCharacter} type represents `U+FFFC`
 * OBJECT REPLACEMENT CHARACTER.
 *
 * @public
 */
export type ObjectReplacementCharacter = CodePoint<0xfffc>;

/**
 * The {@link OBJECT_REPLACEMENT_CHARACTER} constant represents
 * `U+FFFC` OBJECT REPLACEMENT CHARACTER.
 *
 * @public
 */
export const OBJECT_REPLACEMENT_CHARACTER: ObjectReplacementCharacter =
  0xfffc as ObjectReplacementCharacter;
