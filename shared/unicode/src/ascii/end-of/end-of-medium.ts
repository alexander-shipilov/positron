import type { CodePoint } from "../../code-point/code-point";

/**
 * The {@link EndOfMedium} type represents `U+0019` END OF MEDIUM
 * (`EM`).
 *
 * @public
 */
export type EndOfMedium = CodePoint<0x0019>;

/**
 * The {@link END_OF_MEDIUM} constant represents `U+0019` END OF
 * MEDIUM (`EM`).
 *
 * @public
 */
export const END_OF_MEDIUM: EndOfMedium = 0x0019 as EndOfMedium;
