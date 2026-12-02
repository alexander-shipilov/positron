import { never } from "@positron/utils";

import type { NumMathOperator, NumMathValue } from "./@x/css-numeric-types";
import type { MathValue } from "./math-value/math-value";
import type { MathValueImpl } from "./math-value/math-value-impl";
import { NumericPart } from "./part/numeric-part";
import { MATH_OPERATOR } from "./shared/math-operator";

/**
 * The {@link NumericMathValue} class implements operator inspection for
 * `CssMathValue` instances.
 *
 * @public
 */
export class NumericMathValue
  extends NumericPart<MathValueImpl>
  implements MathValue
{
  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.getMathValueOperator}
   */
  public getMathValueOperator($this: NumMathValue): NumMathOperator {
    const { impl } = this;

    switch (true) {
      case $this instanceof impl.CSSMathClamp:
        return MATH_OPERATOR.Clamp;
      case $this instanceof impl.CSSMathInvert:
        return MATH_OPERATOR.Invert;
      case $this instanceof impl.CSSMathMax:
        return MATH_OPERATOR.Max;
      case $this instanceof impl.CSSMathMin:
        return MATH_OPERATOR.Min;
      case $this instanceof impl.CSSMathNegate:
        return MATH_OPERATOR.Negate;
      case $this instanceof impl.CSSMathProduct:
        return MATH_OPERATOR.Product;
      case $this instanceof impl.CSSMathSum:
        return MATH_OPERATOR.Sum;
      default:
        return never("Invalid type");
    }
  }
}
