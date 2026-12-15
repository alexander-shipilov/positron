import type { HexDigitCLower } from "./hex-digit-c-lower";
import type { HexDigitCUpper } from "./hex-digit-c-upper";

/**
 * The {@link HexDigitC} type represents either {@link HexDigitCUpper} (`C`) or
 * {@link HexDigitCLower} (`c`).
 *
 * @public
 */
export type HexDigitC = HexDigitCLower | HexDigitCUpper;
