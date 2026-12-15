import type { HexDigitFLower } from "./hex-digit-f-lower";
import type { HexDigitFUpper } from "./hex-digit-f-upper";

/**
 * The {@link HexDigitF} type represents either {@link HexDigitFUpper} (`F`) or
 * {@link HexDigitFLower} (`f`).
 *
 * @public
 */
export type HexDigitF = HexDigitFLower | HexDigitFUpper;
