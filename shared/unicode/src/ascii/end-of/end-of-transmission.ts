import type { CodePoint } from "../../code-point/code-point";

/**
 * The {@link EndOfTransmission} type represents `U+0004` END OF
 * TRANSMISSION (`EOT`).
 *
 * @public
 */
export type EndOfTransmission = CodePoint<0x0004>;

/**
 * The {@link END_OF_TRANSMISSION} constant represents `U+0004` END
 * OF TRANSMISSION (`EOT`).
 *
 * @public
 */
export const END_OF_TRANSMISSION: EndOfTransmission =
  0x0004 as EndOfTransmission;
