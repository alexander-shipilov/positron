import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link LineFeed} type represents `U+000A` LINE FEED (`\n`).
 *
 * @public
 */
export type LineFeed = CodePoint<0x000a>;

/**
 * The {@link LINE_FEED} constant represents `U+000A` LINE FEED
 * (`\n`).
 *
 * @public
 */
export const LINE_FEED: LineFeed = 0x000a as LineFeed;
