import type { MathValue } from "./math-value";

/**
 * The {@link MathValueClass} type represents an abstract constructor for
 * {@link MathValue} subclasses.
 *
 * @public
 */
export type MathValueClass = abstract new () => MathValue;
