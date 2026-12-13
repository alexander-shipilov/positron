import type { Nominal } from "@positron/utils";

/**
 * The {@link CodePoint} type represents a nominal integer within the valid
 * Unicode code point range `[0, 0x10FFFF]`.
 *
 * @public
 */
export type CodePoint<TNumber extends number = number> = Nominal<
  TNumber,
  "CodePoint"
>;
