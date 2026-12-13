import type { CodePoint } from "../../code-point/code-point";

/**
 * The {@link StartOfHeading} type represents `U+0001` START OF
 * HEADING (`SOH`).
 *
 * @public
 */
export type StartOfHeading = CodePoint<0x0001>;

/**
 * The {@link START_OF_HEADING} constant represents `U+0001` START
 * OF HEADING (`SOH`).
 *
 * @public
 */
export const START_OF_HEADING: StartOfHeading = 0x0001 as StartOfHeading;
