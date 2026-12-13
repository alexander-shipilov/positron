import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link NegativeAcknowledge} type represents `U+0015` NEGATIVE
 * ACKNOWLEDGE (`NAK`).
 *
 * @public
 */
export type NegativeAcknowledge = CodePoint<0x0015>;

/**
 * The {@link NEGATIVE_ACKNOWLEDGE} constant represents `U+0015`
 * NEGATIVE ACKNOWLEDGE (`NAK`).
 *
 * @public
 */
export const NEGATIVE_ACKNOWLEDGE: NegativeAcknowledge =
  0x0015 as NegativeAcknowledge;
