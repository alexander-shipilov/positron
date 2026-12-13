import type { CodePoint } from "../code-point/code-point";

/**
 * @public
 */
export type SurrogateEnd = CodePoint<0xdfff>;

/**
 * @public
 */
export const SURROGATE_END: SurrogateEnd = 0xdfff as SurrogateEnd;
