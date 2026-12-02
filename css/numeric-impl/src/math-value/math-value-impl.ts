import type { Classes } from "../classes/classes";

/**
 * @public
 */
export type MathValueImpl = Omit<
  Classes,
  "CSSMathValue" | "CSSNumericValue" | "CSSUnitValue"
>;
