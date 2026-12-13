import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link Space} type represents `U+0020` SPACE (` `).
 *
 * @public
 */
export type Space = CodePoint<0x0020>;

/**
 * The {@link SPACE} constant represents `U+0020` SPACE (` `).
 *
 * @public
 */
export const SPACE: Space = 0x0020 as Space;
