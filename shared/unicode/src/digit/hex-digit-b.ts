import type { HexDigitBLower } from "./hex-digit-b-lower";
import type { HexDigitBUpper } from "./hex-digit-b-upper";

/**
 * The {@link HexDigitB} type represents either {@link HexDigitBUpper} (`B`) or
 * {@link HexDigitBLower} (`b`).
 *
 * @public
 */
export type HexDigitB = HexDigitBLower | HexDigitBUpper;
