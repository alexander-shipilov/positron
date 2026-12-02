import type { MathInvert } from "./math-invert";
import type { MathNegate } from "./math-negate";

/**
 * The {@link MathUnary} type represents a union of unary CSS math
 * operations.
 *
 * @public
 */
export type MathUnary = MathInvert | MathNegate;
