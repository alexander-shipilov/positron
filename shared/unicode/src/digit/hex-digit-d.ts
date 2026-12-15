import type { HexDigitDLower } from "./hex-digit-d-lower";
import type { HexDigitDUpper } from "./hex-digit-d-upper";

/**
 * The {@link HexDigitD} type represents either {@link HexDigitDUpper} (`D`) or
 * {@link HexDigitDLower} (`d`).
 *
 * @public
 */
export type HexDigitD = HexDigitDLower | HexDigitDUpper;
