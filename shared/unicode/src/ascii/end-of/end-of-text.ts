import type { CodePoint } from "../../code-point/code-point";

/**
 * The {@link EndOfText} type represents `U+0003` END OF TEXT (`ETX`).
 *
 * @public
 */
export type EndOfText = CodePoint<0x0003>;

/**
 * The {@link END_OF_TEXT} constant represents `U+0003` END OF TEXT
 * (`ETX`).
 *
 * @public
 */
export const END_OF_TEXT: EndOfText = 0x0003 as EndOfText;
