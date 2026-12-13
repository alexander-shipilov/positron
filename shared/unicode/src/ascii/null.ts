import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link Null} type represents `U+0000` NULL (`\0`).
 *
 * @public
 */
export type Null = CodePoint<0x0000>;

/**
 * The {@link NULL} constant represents `U+0000` NULL (`\0`).
 *
 * @public
 */
export const NULL: Null = 0x0000 as Null;
