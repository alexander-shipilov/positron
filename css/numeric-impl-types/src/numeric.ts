import type {
  NumMathClamp,
  NumMathClampClass,
  NumMathInvert,
  NumMathInvertClass,
  NumMathMax,
  NumMathMaxClass,
  NumMathMin,
  NumMathMinClass,
  NumMathNegate,
  NumMathNegateClass,
  NumMathOperator,
  NumMathProduct,
  NumMathProductClass,
  NumMathSum,
  NumMathSumClass,
  NumMathUnary,
  NumMathValue,
  NumMathValueClass,
  NumMathVariadic,
  NumNumberish,
  NumNumericHelpers,
  NumNumericType,
  NumNumericValue,
  NumNumericValueClass,
  NumUnitValue,
  NumUnitValueClass,
} from "./@x/css-numeric-types";
import type { MathClampSlots } from "./math-clamp-slots";
import type { MathUnarySlots } from "./math-unary-slots";
import type { MathVariadicSlots } from "./math-variadic-slots";
import type { NumericValueSlots } from "./numeric-value-slots";
import type { SerializeMathOpts } from "./serialize-math-opts";
import type { SerializeOpts } from "./serialize-opts";
import type { SerializeUnitOpts } from "./serialize-unit-opts";
import type { SumValue } from "./sum-value";
import type { TypeMap } from "./type-map";
import type { UnitMap } from "./unit-map";
import type { UnitValueSlots } from "./unit-value-slots";

/**
 * The {@link Numeric} interface aggregates all internal implementation
 * contracts required by a CSS Typed OM numeric runtime.
 *
 * @public
 */
export interface Numeric {
  /**
   * The {@link Numeric.CSS} read-only property returns the factory
   * helpers for creating {@link @positron/css-numeric-types#UnitValue}
   * instances by unit name.
   */
  readonly CSS: NumNumericHelpers;

  /**
   * The {@link Numeric.CSSMathClamp} read-only property returns the
   * {@link @positron/css-numeric-types#MathClampClass} constructor.
   */
  readonly CSSMathClamp: NumMathClampClass;

  /**
   * The {@link Numeric.CSSMathInvert} read-only property returns
   * the {@link @positron/css-numeric-types#MathInvertClass} constructor.
   */
  readonly CSSMathInvert: NumMathInvertClass;

  /**
   * The {@link Numeric.CSSMathMax} read-only property returns
   * the {@link @positron/css-numeric-types#MathMaxClass} constructor.
   */
  readonly CSSMathMax: NumMathMaxClass;

  /**
   * The {@link Numeric.CSSMathMin} read-only property returns
   * the {@link @positron/css-numeric-types#MathMinClass} constructor.
   */
  readonly CSSMathMin: NumMathMinClass;

  /**
   * The {@link Numeric.CSSMathNegate} read-only property returns
   * the {@link @positron/css-numeric-types#MathNegateClass} constructor.
   */
  readonly CSSMathNegate: NumMathNegateClass;

  /**
   * The {@link Numeric.CSSMathProduct} read-only property returns
   * the {@link @positron/css-numeric-types#MathProductClass} constructor.
   */
  readonly CSSMathProduct: NumMathProductClass;

  /**
   * The {@link Numeric.CSSMathSum} read-only property returns
   * the {@link @positron/css-numeric-types#MathSumClass} constructor.
   */
  readonly CSSMathSum: NumMathSumClass;

  /**
   * The {@link Numeric.CSSMathValue} read-only property returns
   * the {@link @positron/css-numeric-types#MathValueClass} abstract
   * constructor.
   */
  readonly CSSMathValue: NumMathValueClass;

  /**
   * The {@link Numeric.CSSNumericValue} read-only property returns
   * the {@link @positron/css-numeric-types#NumericValueClass} abstract
   * constructor and parser.
   */
  readonly CSSNumericValue: NumNumericValueClass;

  /**
   * The {@link Numeric.CSSUnitValue} read-only property returns
   * the {@link @positron/css-numeric-types#UnitValueClass} constructor.
   */
  readonly CSSUnitValue: NumUnitValueClass;

  /**
   * The {@link Numeric.addNumericTypes} method implements the CSS Typed OM
   * `add two types` algorithm.
   *
   * {@link https://www.w3.org/TR/css-typed-om-1/#cssnumericvalue-add-two-types}
   *
   * @param type - The initial numeric type.
   *
   * @param types - Additional numeric types to add.
   *
   * @returns The combined {@link TypeMap}.
   *
   * @throws `TypeError` If the types are incompatible and cannot be added.
   */
  addNumericTypes(type: TypeMap, ...types: TypeMap[]): TypeMap;

  /**
   * The {@link Numeric.addNumericValues} method implements the CSS Typed OM
   * `add(...values)` method algorithm.
   *
   * @see {@link https://www.w3.org/TR/css-typed-om-1/#dom-cssnumericvalue-add}
   *
   * @param $this - The initial
   * {@link @positron/css-numeric-types#NumericValue}.
   *
   * @param values - Addends as numbers or
   * {@link @positron/css-numeric-types#NumericValue} objects.
   *
   * @returns A {@link @positron/css-numeric-types#UnitValue} or
   * {@link @positron/css-numeric-types#MathSum} representing the sum.
   *
   * @throws `TypeError` If operand types are incompatible.
   */
  addNumericValues(
    $this: NumNumericValue,
    ...values: NumNumberish[]
  ): NumMathSum | NumUnitValue;

  /**
   * The {@link Numeric.areEqualNumericValues} method implements the CSS Typed
   * OM `equal numeric values` algorithm:
   *
   * @see {@link https://www.w3.org/TR/css-typed-om-1/#equal-numeric-value}
   *
   * @param value1 - The first
   * {@link @positron/css-numeric-types#NumericValue} to compare.
   *
   * @param value2 - The second
   * {@link @positron/css-numeric-types#NumericValue} to compare.
   *
   * @returns `true` if `value1` and `value2` are equal numeric values;
   * otherwise, `false`.
   */
  areEqualNumericValues(
    value1: NumNumericValue,
    value2: NumNumericValue,
  ): boolean;

  /**
   * The {@link Numeric.createNumericTypeFromUnit} method implements the CSS
   * Typed OM `create a type from a unit` algorithm.
   *
   * @see {@link https://www.w3.org/TR/css-typed-om-1/#cssnumericvalue-create-a-type}
   *
   * @param unit - The numeric unit identifier.
   *
   * @param power - Optional exponent power. Default is `1`.
   *
   * @returns A new {@link TypeMap} instance.
   *
   * @throws `TypeError` If `unit` is not recognized.
   */
  createNumericTypeFromUnit(unit: string, power?: number): TypeMap;

  /**
   * The {@link Numeric.createNumericTypeFromUnitMap} method implements the CSS
   * Typed OM `create a type from a unit map` algorithm.
   *
   * @see {@link https://www.w3.org/TR/css-typed-om-1/#create-a-type-from-a-unit-map}
   *
   * @param unitMap - The map of units to integer powers.
   *
   * @returns The resulting {@link TypeMap}.
   *
   * @throws `TypeError` If `unitMap` is empty or contains incompatible units.
   */
  createNumericTypeFromUnitMap(unitMap: UnitMap): TypeMap;

  /**
   * The {@link Numeric.createSumValue} method implements the CSS Typed OM
   * `create a sum value` algorithm.
   *
   * @see {@link https://www.w3.org/TR/css-typed-om-1/#create-a-sum-value}
   *
   * @param $this - The {@link @positron/css-numeric-types#NumericValue} to
   * convert.
   *
   * @returns A normalized {@link SumValue} representation.
   *
   * @throws `TypeError` If `$this` cannot be represented as a sum value.
   */
  createSumValue($this: NumNumericValue): SumValue;

  /**
   * The {@link Numeric.divNumericValues} method implements the CSS Typed OM
   * `div(...values)` method algorithm.
   *
   * @see {@link https://www.w3.org/TR/css-typed-om-1/#dom-cssnumericvalue-div}
   *
   * @param $this - The dividend
   * {@link @positron/css-numeric-types#NumericValue}.
   *
   * @param values - Divisors as numbers or
   * {@link @positron/css-numeric-types#NumericValue} objects.
   *
   * @returns A {@link @positron/css-numeric-types#UnitValue} or
   * {@link @positron/css-numeric-types#MathProduct} representing the quotient.
   *
   * @throws `RangeError` If any divisor resolves to `0` or `-0`.
   *
   * @throws `TypeError` If any argument has an incompatible type.
   */
  divNumericValues(
    $this: NumNumericValue,
    ...values: NumNumberish[]
  ): NumMathProduct | NumUnitValue;

  /**
   * The {@link Numeric.equalsNumericValue} method implements the CSS Typed OM
   * `equals(...values)` method algorithm.
   *
   * @see {@link https://www.w3.org/TR/css-typed-om-1/#dom-cssnumericvalue-equals}
   *
   * @param $this - The target
   * {@link @positron/css-numeric-types#NumericValue} instance.
   *
   * @param values - The numbers or
   * {@link @positron/css-numeric-types#NumericValue} objects to compare.
   *
   * @returns `true` if every item equals `$this`; otherwise, `false`.
   */
  equalsNumericValue(
    $this: NumNumericValue,
    ...values: NumNumberish[]
  ): boolean;

  /**
   * The {@link Numeric.getMathClampInternalSlots} method returns the internal
   * slots associated with the specified
   * {@link @positron/css-numeric-types#MathClamp} instance.
   *
   * @param value - The {@link @positron/css-numeric-types#MathClamp}
   * instance whose internal slots are requested.
   *
   * @returns The {@link MathClampSlots} associated with `value`.
   *
   * @throws `ReferenceError` If there are no internal slots registered
   * for `value`.
   */
  getMathClampInternalSlots(value: NumMathClamp): MathClampSlots;

  /**
   * The {@link Numeric.getMathUnaryInternalSlots} method returns the internal
   * slots associated with the specified math unary operation instance.
   *
   * @param value - The {@link @positron/css-numeric-types#MathUnary} instance
   * whose internal slots are requested.
   *
   * @returns The {@link MathUnarySlots} associated with `value`.
   *
   * @throws `ReferenceError` If there are no internal slots registered
   * for `value`.
   */
  getMathUnaryInternalSlots(value: NumMathUnary): MathUnarySlots;

  /**
   * The {@link Numeric.getMathValueOperator} method implements the CSS Typed
   * OM `operator` attribute getter algorithm.
   *
   * {@link https://www.w3.org/TR/css-typed-om-1/#dom-cssmathvalue-operator}
   *
   * @param $this - The {@link @positron/css-numeric-types#MathValue}
   * instance to inspect.
   *
   * @returns The corresponding
   * {@link @positron/css-numeric-types#MathOperator} member.
   */
  getMathValueOperator($this: NumMathValue): NumMathOperator;

  /**
   * The {@link Numeric.getMathVariadicInternalSlots} method returns the
   * internal slots associated with the specified math variadic operation
   * instance.
   *
   * @param value - The {@link @positron/css-numeric-types#MathVariadic}
   * instance whose internal slots are requested.
   *
   * @returns The {@link MathVariadicSlots} associated with `value`.
   *
   * @throws `ReferenceError` If there are no internal slots registered
   * for `value`.
   */
  getMathVariadicInternalSlots(value: NumMathVariadic): MathVariadicSlots;

  /**
   * The {@link Numeric.getNumericValueInternalSlots} method returns the
   * internal slots associated with the specified {@link NumericValueSlots}
   * instance.
   *
   * @param value - The
   * {@link @positron/css-numeric-impl-types#NumericValueSlots} instance whose
   * internal slots are requested.
   *
   * @returns The {@link NumericValueSlots} associated with `value`.
   *
   * @throws `ReferenceError` If there are no internal slots registered
   * for `value`.
   */
  getNumericValueInternalSlots(value: NumNumericValue): NumericValueSlots;

  /**
   * The {@link Numeric.getNumericValueType} method implements the CSS Typed OM
   * `type()` method algorithm.
   *
   * @see {@link https://www.w3.org/TR/css-typed-om-1/#dom-cssnumericvalue-type}
   *
   * @param $this - The target {@link @positron/css-numeric-types#NumericValue}.
   *
   * @returns A {@link @positron/css-numeric-types#NumericType} object.
   */
  getNumericValueType($this: NumNumericValue): NumNumericType;

  /**
   * The {@link Numeric.getUnitValueInternalSlots} method returns the internal
   * slots associated with the specified
   * {@link @positron/css-numeric-types#UnitValue} instance.
   *
   * @param value - The {@link @positron/css-numeric-types#UnitValue}
   * instance whose internal slots are requested.
   *
   * @returns The {@link UnitValueSlots} associated with `value`.
   *
   * @throws `ReferenceError` If there are no internal slots registered
   * for `value`.
   */
  getUnitValueInternalSlots(value: NumUnitValue): UnitValueSlots;

  /**
   * The {@link Numeric.initMathClamp} method implements the CSS Typed OM
   * `CSSMathClamp(lower, value, upper)` constructor algorithm.
   *
   * @see {@link https://www.w3.org/TR/css-typed-om-1/#dom-cssmathclamp-cssmathclamp}
   *
   * @param $this - The {@link @positron/css-numeric-types#MathClamp} instance
   * being constructed.
   *
   * @param lower - The minimum bound value.
   *
   * @param value - The preferred value.
   *
   * @param upper - The maximum bound value.
   *
   * @throws `TypeError` If arguments have incompatible types.
   */
  initMathClamp(
    $this: NumMathClamp,
    lower: NumNumberish,
    value: NumNumberish,
    upper: NumNumberish,
  ): void;

  /**
   * The {@link Numeric.initMathInvert} method implements the CSS Typed OM
   * `CSSMathInvert(arg)` constructor algorithm.
   *
   * @see {@link https://www.w3.org/TR/css-typed-om-1/#dom-cssmathinvert-cssmathinvert}
   *
   * @param $this - The {@link @positron/css-numeric-types#MathInvert}
   * instance being constructed.
   *
   * @param arg - The operand value to invert.
   */
  initMathInvert($this: NumMathInvert, arg: NumNumberish): void;

  /**
   * The {@link Numeric.initMathMax} method implements the CSS Typed OM
   * `CSSMathMax(...args)` constructor algorithm.
   *
   * {@link https://www.w3.org/TR/css-typed-om-1/#dom-cssmathmax-cssmathmax}
   *
   * @param $this - The {@link @positron/css-numeric-types#MathMax} instance
   * being constructed.
   *
   * @param args - Operand values to compare.
   *
   * @throws `SyntaxError` If `args` is empty.
   *
   * @throws `TypeError` If operands have incompatible types.
   */
  initMathMax($this: NumMathMax, args: readonly NumNumberish[]): void;

  /**
   * The {@link Numeric.initMathMin} method implements the CSS Typed OM
   * `CSSMathMin(...args)` constructor algorithm.
   *
   * {@link https://www.w3.org/TR/css-typed-om-1/#dom-cssmathmin-cssmathmin}
   *
   * @param $this - The {@link @positron/css-numeric-types#MathMin} instance
   * being constructed.
   *
   * @param args - Operand values to compare.
   *
   * @throws `SyntaxError` If `args` is empty.
   *
   * @throws `TypeError` If operands have incompatible types.
   */
  initMathMin($this: NumMathMin, args: readonly NumNumberish[]): void;

  /**
   * The {@link Numeric.initMathNegate} method implements the CSS Typed OM
   * `CSSMathNegate(arg)` constructor algorithm.
   *
   * @see {@link https://www.w3.org/TR/css-typed-om-1/#dom-cssmathnegate-cssmathnegate}
   *
   * @param $this - The {@link @positron/css-numeric-types#MathNegate}
   * instance being constructed.
   *
   * @param arg - The operand value to negate.
   */
  initMathNegate($this: NumMathNegate, arg: NumNumberish): void;

  /**
   * The {@link Numeric.initMathProduct} method implements the CSS Typed OM
   * `CSSMathProduct(...args)` constructor algorithm.
   *
   * @see {@link https://www.w3.org/TR/css-typed-om-1/#dom-cssmathproduct-cssmathproduct}
   *
   * @param $this - The {@link @positron/css-numeric-types#MathProduct}
   * instance being constructed.
   *
   * @param args - Operand values to multiply.
   *
   * @throws `SyntaxError` If `args` is empty.
   *
   * @throws `TypeError` If operands cannot be multiplied.
   */
  initMathProduct($this: NumMathProduct, args: readonly NumNumberish[]): void;

  /**
   * The {@link Numeric.initMathSum} method implements the CSS Typed OM
   * `CSSMathSum(...args)` constructor algorithm.
   *
   * {@link https://www.w3.org/TR/css-typed-om-1/#dom-cssmathsum-cssmathsum}
   *
   * @param $this - The {@link @positron/css-numeric-types#MathSum} instance
   * being constructed.
   *
   * @param args - Operand values to sum.
   *
   * @throws `SyntaxError` If `args` is empty.
   *
   * @throws `TypeError` If operands have incompatible types.
   */
  initMathSum($this: NumMathSum, args: readonly NumNumberish[]): void;

  /**
   * The {@link Numeric.initUnitValue} method implements the CSS Typed OM
   * `CSSUnitValue(...args)` constructor algorithm.
   *
   * @see {@link https://www.w3.org/TR/css-typed-om-1/#dom-cssunitvalue-cssunitvalue}
   *
   * @param $this - The {@link @positron/css-numeric-types#UnitValue}
   * instance being constructed.
   *
   * @param value - The finite numeric value.
   *
   * @param unit - The validated {@link @positron/css-numeric-types#Unit}
   * identifier.
   *
   * @throws `TypeError` If `unit` is invalid.
   *
   * @throws `TypeError` If `value` is not a finite number.
   */
  initUnitValue($this: NumUnitValue, value: number, unit: string): void;

  /**
   * The {@link Numeric.invNumericType} method implements the CSS Typed OM
   * `invert a type` algorithm.
   *
   * @see {@link https://www.w3.org/TR/css-typed-om-1/#cssnumericvalue-invert-a-type}
   *
   * @param type - The numeric type to invert.
   *
   * @returns The inverted {@link TypeMap}.
   */
  invNumericType(type: TypeMap): TypeMap;

  /**
   * The {@link Numeric.invNumericValue} method implements the CSS Typed OM
   * `invert a CSSNumericValue` algorithm.
   *
   * @see {@link https://www.w3.org/TR/css-typed-om-1/#cssmath-invert-a-cssnumericvalue}
   *
   * @param $this - The {@link @positron/css-numeric-types#NumericValue}
   * to invert.
   *
   * @returns The inverted {@link @positron/css-numeric-types#NumericValue}.
   *
   * @throws `RangeError` If `$this` is a unitless `0` or `-0`.
   */
  invNumericValue($this: NumNumericValue): NumNumericValue;

  /**
   * The {@link Numeric.maxNumericValues} method implements the CSS Typed
   * OM `max(...values)` method algorithm.
   *
   * @see {@link https://www.w3.org/TR/css-typed-om-1/#dom-cssnumericvalue-max}
   *
   * @param $this - The initial
   * {@link @positron/css-numeric-types#NumericValue}.
   *
   * @param values - Additional operands to compare.
   *
   * @returns A {@link @positron/css-numeric-types#UnitValue} or
   * {@link @positron/css-numeric-types#MathMax} representing the maximum.
   *
   * @throws `TypeError` If operand types are incompatible.
   */
  maxNumericValues(
    $this: NumNumericValue,
    ...values: NumNumberish[]
  ): NumMathMax | NumUnitValue;

  /**
   * The {@link Numeric.minNumericValues} method implements the CSS Typed
   * OM `min(...values)` method algorithm.
   *
   * @see {@link https://www.w3.org/TR/css-typed-om-1/#dom-cssnumericvalue-min}
   *
   * @param $this - The initial
   * {@link @positron/css-numeric-types#NumericValue}.
   *
   * @param values - Additional operands to compare.
   *
   * @returns A {@link @positron/css-numeric-types#UnitValue} or
   * {@link @positron/css-numeric-types#MathMin} representing the minimum.
   *
   * @throws `TypeError` If operand types are incompatible.
   */
  minNumericValues(
    $this: NumNumericValue,
    ...values: NumNumberish[]
  ): NumMathMin | NumUnitValue;

  /**
   * The {@link Numeric.mulNumericTypes} method implements the CSS Typed OM
   * `multiply two types` algorithm.
   *
   * @see {@link https://www.w3.org/TR/css-typed-om-1/#cssnumericvalue-multiply-two-types}
   *
   * @param type - The initial numeric type.
   *
   * @param types - Additional numeric types to multiply.
   *
   * @returns The resulting product {@link TypeMap}.
   *
   * @throws `TypeError` If percent hints conflict across types.
   */
  mulNumericTypes(type: TypeMap, ...types: TypeMap[]): TypeMap;

  /**
   * The {@link Numeric.mulNumericValues} method implements the CSS Typed OM
   * `mul(...values)` method algorithm:
   *
   * @see {@link https://www.w3.org/TR/css-typed-om-1/#dom-cssnumericvalue-mul}
   *
   * @param $this - The initial
   * {@link @positron/css-numeric-types#NumericValue}.
   *
   * @param values - Multiplicands as numbers or
   * {@link @positron/css-numeric-types#NumericValue} objects.
   *
   * @returns A {@link @positron/css-numeric-types#UnitValue} or
   * {@link @positron/css-numeric-types#MathProduct} representing the
   * product.
   *
   * @throws `TypeError` If operand types cannot be multiplied.
   */
  mulNumericValues(
    $this: NumNumericValue,
    ...values: NumNumberish[]
  ): NumMathProduct | NumUnitValue;

  /**
   * The {@link Numeric.negNumericValue} method implements the CSS Typed OM
   * `negate a CSSNumericValue` algorithm.
   *
   * @see {@link https://www.w3.org/TR/css-typed-om-1/#cssmath-negate-a-cssnumericvalue}
   *
   * @param $this - The {@link @positron/css-numeric-types#NumericValue} to
   * negate.
   *
   * @returns The negated {@link @positron/css-numeric-types#NumericValue}.
   */
  negNumericValue($this: NumNumericValue): NumNumericValue;

  /**
   * The {@link Numeric.parse} method implements the CSS Typed OM
   * `parse(cssText)` method algorithm.
   *
   * {@link https://www.w3.org/TR/css-typed-om-1/#dom-cssnumericvalue-parse}
   *
   * @param cssText - The CSS numeric or math expression string to parse.
   *
   * @returns The parsed {@link @positron/css-numeric-types#NumericValue}
   * instance.
   *
   * @throws `SyntaxError` If `cssText` is not a valid CSS numeric value.
   */
  parse(cssText: string): NumNumericValue;

  /**
   * The {@link Numeric.rectifyNumberish} method implements the CSS Typed
   * OM
   * `rectify a numberish value` algorithm.
   *
   * {@link https://www.w3.org/TR/css-typed-om-1/#rectify-a-numberish-value}
   *
   * @param num - A number or
   * {@link @positron/css-numeric-types#NumericValue} instance.
   *
   * @param unit - Optional unit identifier for numeric values.
   * Default is `"number"`.
   *
   * @returns A registered {@link @positron/css-numeric-types#NumericValue}
   * instance.
   *
   * @throws `TypeError` If `num` is a non-finite number.
   *
   * @throws `TypeError` If `num` is a number and `unit` cannot be converted to
   * a {@link @positron/css-numeric-types#Unit}.
   *
   * @throws `ReferenceError` If `num` is not a number and no internal slots
   * are registered for `num`.
   */
  rectifyNumberish(num: NumNumberish, unit?: string): NumNumericValue;

  /**
   * The {@link Numeric.serializeMathValue} method implements the CSS Typed OM
   * `serialize a CSSMathValue` algorithm.
   *
   * @see {@link https://www.w3.org/TR/css-typed-om-1/#calc-serialization}
   *
   * @param $this - The {@link @positron/css-numeric-types#MathValue} to
   * serialize.
   *
   * @param opts - Optional math serialization flags.
   *
   * @returns The serialized CSS math expression.
   */
  serializeMathValue($this: NumMathValue, opts?: SerializeMathOpts): string;

  /**
   * The {@link Numeric.serializeNumericValue} method implements the CSS Typed
   * OM `serialize a CSSNumericValue` algorithm.
   *
   * @see {@link https://www.w3.org/TR/css-typed-om-1/#numericvalue-serialization}
   *
   * @param $this - The {@link @positron/css-numeric-types#NumericValue} to
   * serialize.
   *
   * @param opts - Optional serialization settings.
   *
   * @returns The serialized CSS numeric string.
   */
  serializeNumericValue($this: NumNumericValue, opts?: SerializeOpts): string;

  /**
   * The {@link Numeric.serializeUnitValue} method implements the CSS Typed OM
   * `serialize a CSSUnitValue` algorithm.
   *
   * @see {@link https://www.w3.org/TR/css-typed-om-1/#unitvalue-serialization}
   *
   * @param $this - The {@link @positron/css-numeric-types#UnitValue} to
   * serialize.
   *
   * @param opts - Optional range-clamping bounds.
   *
   * @returns The serialized CSS unit value string.
   */
  serializeUnitValue($this: NumUnitValue, opts?: SerializeUnitOpts): string;

  /**
   * The {@link Numeric.setUnitValueInternalValue} method updates the numeric
   * `value` internal slot of the specified
   * {@link @positron/css-numeric-types#UnitValue} instance.
   *
   * @param $this - The {@link @positron/css-numeric-types#UnitValue}
   * instance to update.
   *
   * @param value - The new finite numeric value.
   *
   * @throws `TypeError` If `value` is a non-finite number.
   *
   * @throws `ReferenceError` If there are no internal slots registered
   * for `$this`.
   */
  setUnitValueInternalValue($this: NumUnitValue, value: number): void;

  /**
   * The {@link Numeric.subNumericValues} method implements the CSS Typed OM
   * `sub(...values)` method algorithm.
   *
   * @see {@link https://www.w3.org/TR/css-typed-om-1/#dom-cssnumericvalue-sub}
   *
   * @param $this - The minuend
   * {@link @positron/css-numeric-types#NumericValue}.
   *
   * @param values - Subtrahends as numbers or
   * {@link @positron/css-numeric-types#NumericValue} objects.
   *
   * @returns A {@link @positron/css-numeric-types#UnitValue} or
   * {@link @positron/css-numeric-types#MathSum} representing the
   * difference.
   *
   * @throws `TypeError` If operand types are incompatible.
   */
  subNumericValues(
    $this: NumNumericValue,
    ...values: NumNumberish[]
  ): NumMathSum | NumUnitValue;

  /**
   * The {@link Numeric.toMathSum} method implements the CSS Typed OM
   * `toSum(...units)` method algorithm.
   *
   * {@link https://www.w3.org/TR/css-typed-om-1/#dom-cssnumericvalue-tosum}
   *
   * @param $this - The {@link @positron/css-numeric-types#NumericValue} to
   * convert.
   *
   * @param units - Target unit identifiers.
   *
   * @returns A {@link @positron/css-numeric-types#MathSum} containing the
   * converted {@link @positron/css-numeric-types#UnitValue} terms.
   *
   * @throws `SyntaxError` If any identifier in `units` is invalid.
   *
   * @throws `TypeError` If `$this` cannot be expressed in the given `units`.
   */
  toMathSum($this: NumNumericValue, ...units: string[]): NumMathSum;

  /**
   * The {@link Numeric.toUnitValue} method implements the CSS Typed OM
   * `to(unit)` method algorithm.
   *
   * @see {@link https://www.w3.org/TR/css-typed-om-1/#dom-cssnumericvalue-to}
   *
   * @param $this - The {@link @positron/css-numeric-types#NumericValue} to
   * convert.
   *
   * @param unit - Target unit identifier.
   *
   * @returns A {@link @positron/css-numeric-types#UnitValue} expressed in
   * `unit`.
   *
   * @throws `SyntaxError` If `unit` is not a valid unit identifier.
   *
   * @throws `TypeError` If `$this` cannot be converted into `unit`.
   */
  toUnitValue($this: NumNumericValue, unit: string): NumUnitValue;
}
