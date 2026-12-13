import type { CodePoint } from "../../code-point/code-point";

/**
 * The {@link EndOfTransmissionBlock} type represents `U+0017` END OF
 * TRANSMISSION BLOCK (`ETB`).
 *
 * @public
 */
export type EndOfTransmissionBlock = CodePoint<0x0017>;

/**
 * The {@link END_OF_TRANSMISSION_BLOCK} constant represents
 * `U+0017` END OF TRANSMISSION BLOCK (`ETB`).
 *
 * @public
 */
export const END_OF_TRANSMISSION_BLOCK: EndOfTransmissionBlock =
  0x0017 as EndOfTransmissionBlock;
