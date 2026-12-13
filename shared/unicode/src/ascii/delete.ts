import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link Delete} type represents `U+007F` DELETE (`DEL`).
 *
 * @public
 */
export type Delete = CodePoint<0x007f>;

/**
 * The {@link DELETE} constant represents `U+007F` DELETE (`DEL`).
 *
 * @public
 */
export const DELETE: Delete = 0x007f as Delete;
