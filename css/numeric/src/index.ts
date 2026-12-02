/**
 * The `@positron/css-numeric` package provides ready-to-use CSS Typed OM
 * numeric value constructors (`CSSUnitValue`, `CSSMathSum`, `CSSMathProduct`,
 * etc.) and `CSS.<unit>(value)` factory helpers.
 *
 * @packageDocumentation
 */

import {
  Numeric,
  NumericComparer,
  NumericConverter,
  NumericFactory,
  NumericHelpers,
  NumericMathValue,
  NumericParser,
  NumericRegistry,
  NumericSerializer,
  NumericStorage,
  NumericType,
  NumericValue,
  TypeMap,
  UnitMap,
} from "@positron/css-numeric-impl";

/**
 * @internal
 */
const NumericImpl = new Numeric({
  Comparer: NumericComparer,
  Converter: NumericConverter,
  CSS: NumericHelpers,
  Factory: NumericFactory,
  MathValue: NumericMathValue,
  NumericValue: NumericValue,
  Parser: NumericParser,
  Registry: NumericRegistry,
  Serializer: NumericSerializer,
  Storage: NumericStorage,
  Type: NumericType,
  TypeMap: TypeMap,
  UnitMap: UnitMap,
});

export const {
  /**
   * The {@link CSS} namespace object provides shorthand factory methods for
   * creating {@link CSSUnitValue} instances (e.g., `CSS.px(10)`).
   *
   * @public
   */
  CSS,

  /**
   * The {@link CSSMathClamp} constructor represents a CSS `clamp()` math
   * function value.
   *
   * @public
   */
  CSSMathClamp,

  /**
   * The {@link CSSMathInvert} constructor represents a multiplicative inverse
   * (`1 / x`) CSS math value.
   *
   * @public
   */
  CSSMathInvert,

  /**
   * The {@link CSSMathMax} constructor represents a CSS `max()` math function
   * value.
   *
   * @public
   */
  CSSMathMax,

  /**
   * The {@link CSSMathMin} constructor represents a CSS `min()` math function
   * value.
   *
   * @public
   */
  CSSMathMin,

  /**
   * The {@link CSSMathNegate} constructor represents an additive negation
   * (`-x`) CSS math value.
   *
   * @public
   */
  CSSMathNegate,

  /**
   * The {@link CSSMathProduct} constructor represents a product (`*` or `/`)
   * CSS math value.
   *
   * @public
   */
  CSSMathProduct,

  /**
   * The {@link CSSMathSum} constructor represents a sum (`+` or `-`) CSS math
   * value.
   *
   * @public
   */
  CSSMathSum,

  /**
   * The {@link CSSMathValue} abstract base class represents complex CSS math
   * expressions.
   *
   * @public
   */
  CSSMathValue,

  /**
   * The {@link CSSNumericValue} abstract base class represents all CSS Typed
   * OM numeric values.
   *
   * @public
   */
  CSSNumericValue,

  /**
   * The {@link CSSUnitValue} constructor represents a single numeric value
   * paired with a CSS unit.
   *
   * @public
   */
  CSSUnitValue,
} = NumericImpl;
