import type { HexDigitALower } from "./hex-digit-a-lower";
import type { HexDigitAUpper } from "./hex-digit-a-upper";

/**
 * The {@link HexDigitA} type represents either {@link HexDigitAUpper} (`A`) or
 * {@link HexDigitALower} (`a`).
 *
 * @public
 */
export type HexDigitA = HexDigitALower | HexDigitAUpper;
