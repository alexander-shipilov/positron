import type { CodePoint } from "../code-point/code-point";

/**
 * @public
 */
export type SurrogateStart = CodePoint<0xd800>;

/**
 * @public
 */
export const SURROGATE_START: SurrogateStart = 0xd800 as SurrogateStart;
