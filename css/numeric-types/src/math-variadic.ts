import type { MathMax } from "./math-max";
import type { MathMin } from "./math-min";
import type { MathProduct } from "./math-product";
import type { MathSum } from "./math-sum";

/**
 * The {@link MathVariadic} type represents a union of variadic CSS
 * mathematical operations.
 *
 * @public
 */
export type MathVariadic = MathMax | MathMin | MathProduct | MathSum;
