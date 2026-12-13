import type { CodePoint } from "../../code-point/code-point";

/**
 * The {@link StartOfText} type represents `U+0002` START OF TEXT
 * (`STX`).
 *
 * @public
 */
export type StartOfText = CodePoint<0x0002>;

/**
 * The {@link START_OF_TEXT} constant represents `U+0002` START OF
 * TEXT (`STX`).
 *
 * @public
 */
export const START_OF_TEXT: StartOfText = 0x0002 as StartOfText;
