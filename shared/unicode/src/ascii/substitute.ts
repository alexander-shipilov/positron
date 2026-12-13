import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link Substitute} type represents `U+001A` SUBSTITUTE (`SUB`).
 *
 * @public
 */
export type Substitute = CodePoint<0x001a>;

/**
 * The {@link SUBSTITUTE} constant represents `U+001A` SUBSTITUTE
 * (`SUB`).
 *
 * @public
 */
export const SUBSTITUTE: Substitute = 0x001a as Substitute;
