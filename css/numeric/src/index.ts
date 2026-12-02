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
   * @public
   */
  CSS,

  /**
   * @public
   */
  CSSMathClamp,

  /**
   * @public
   */
  CSSMathInvert,

  /**
   * @public
   */
  CSSMathMax,

  /**
   * @public
   */
  CSSMathMin,

  /**
   * @public
   */
  CSSMathNegate,

  /**
   * @public
   */
  CSSMathProduct,

  /**
   * @public
   */
  CSSMathSum,

  /**
   * @public
   */
  CSSMathValue,

  /**
   * @public
   */
  CSSNumericValue,

  /**
   * @public
   */
  CSSUnitValue,
} = NumericImpl;
