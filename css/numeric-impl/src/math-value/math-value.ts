import type { ImplNumeric } from "../@x/css-numeric-impl-types";

/**
 * The {@link MathValue} type defines operator inspection operations for CSS
 * Typed OM math expressions.
 *
 * @public
 */
export type MathValue = Pick<ImplNumeric, "getMathValueOperator">;
