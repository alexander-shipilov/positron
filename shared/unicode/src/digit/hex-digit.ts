import type { Digit } from "./digit";
import type { HexDigitA } from "./hex-digit-a";
import type { HexDigitB } from "./hex-digit-b";
import type { HexDigitC } from "./hex-digit-c";
import type { HexDigitD } from "./hex-digit-d";
import type { HexDigitE } from "./hex-digit-e";
import type { HexDigitF } from "./hex-digit-f";

/**
 * The {@link HexDigit} type represents a union of hexadecimal digits.
 *
 * @public
 */
export type HexDigit =
  Digit | HexDigitA | HexDigitB | HexDigitC | HexDigitD | HexDigitE | HexDigitF;
