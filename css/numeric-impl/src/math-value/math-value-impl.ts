import type { Classes } from "../classes/classes";

/**
 * The {@link MathValueImpl} type defines the minimal facade contract required
 * by {@link NumericMathValue}.
 *
 * @public
 */
export type MathValueImpl = Omit<
  Classes,
  "CSSMathValue" | "CSSNumericValue" | "CSSUnitValue"
>;
