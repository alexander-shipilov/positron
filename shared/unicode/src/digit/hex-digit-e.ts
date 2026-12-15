import type { HexDigitELower } from "./hex-digit-e-lower";
import type { HexDigitEUpper } from "./hex-digit-e-upper";

/**
 * The {@link HexDigitE} type represents either {@link HexDigitEUpper} (`E`) or
 * {@link HexDigitELower} (`e`).
 *
 * @public
 */
export type HexDigitE = HexDigitELower | HexDigitEUpper;
