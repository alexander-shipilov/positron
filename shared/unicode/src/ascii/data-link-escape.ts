import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link DataLinkEscape} type represents `U+0010` DATA LINK
 * ESCAPE (`DLE`).
 *
 * @public
 */
export type DataLinkEscape = CodePoint<0x0010>;

/**
 * The {@link DATA_LINK_ESCAPE} constant represents `U+0010` DATA
 * LINK ESCAPE (`DLE`).
 *
 * @public
 */
export const DATA_LINK_ESCAPE: DataLinkEscape = 0x0010 as DataLinkEscape;
