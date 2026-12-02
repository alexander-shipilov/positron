import type { Nominal } from "@positron/utils";

/**
 * The {@link Code} type represents a nominal integer within the valid Unicode
 * code point range `[0, 0x10FFFF]`.
 *
 * @public
 */
export type Code = Nominal<number, "Code">;
