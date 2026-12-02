import type {
  ImplMathClampSlots,
  ImplMathUnarySlots,
  ImplMathVariadicSlots,
  ImplNumeric,
  ImplNumericValueSlots,
  ImplSerializeMathOpts,
  ImplSerializeOpts,
  ImplSerializeUnitOpts,
  ImplSumValue,
  ImplTypeMap,
  ImplUnitMap,
  ImplUnitValueSlots,
} from "./@x/css-numeric-impl-types";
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
import type { Comparer } from "./comparer/comparer";
import type { Converter } from "./converter/converter";
import type { MathValue } from "./math-value/math-value";
import type { NumericOpts } from "./numeric-opts";
import type { Parser } from "./parser/parser";
import type { Registry } from "./registry/registry";
import type { Serializer } from "./serializer/serializer";
import type { Type } from "./type/type";
import type { Value } from "./value/value";

/**
 * The {@link @positron/types#Numeric} class is the main facade assembling CSS
 * Typed OM constructors, unit helpers, and operation segments.
 *
 * @public
 */
export class Numeric implements ImplNumeric {
  /**
   *
   */
  public readonly CSS: NumNumericHelpers;

  /**
   *
   */
  public readonly CSSMathClamp: NumMathClampClass;

  /**
   *
   */
  public readonly CSSMathInvert: NumMathInvertClass;

  /**
   *
   */
  public readonly CSSMathMax: NumMathMaxClass;

  /**
   *
   */
  public readonly CSSMathMin: NumMathMinClass;

  /**
   *
   */
  public readonly CSSMathNegate: NumMathNegateClass;

  /**
   *
   */
  public readonly CSSMathProduct: NumMathProductClass;

  /**
   *
   */
  public readonly CSSMathSum: NumMathSumClass;

  /**
   *
   */
  public readonly CSSMathValue: NumMathValueClass;

  /**
   *
   */
  public readonly CSSNumericValue: NumNumericValueClass;

  /**
   *
   */
  public readonly CSSUnitValue: NumUnitValueClass;

  /**
   * The {@link Numeric.Converter} read-only property holds numeric value
   * comparer.
   */
  protected readonly Comparer: Comparer;

  /**
   * The {@link Numeric.Converter} read-only property holds numeric value
   * converter.
   */
  protected readonly Converter: Converter;

  /**
   * The {@link Numeric.MathValue} read-only property holds the math operator
   * resolution strategy.
   */
  protected readonly MathValue: MathValue;

  /**
   * The {@link Numeric.NumericValue} read-only property holds the numeric
   * arithmetic and aggregation strategy.
   */
  protected readonly NumericValue: Value;

  /**
   * The {@link Numeric.Parser} read-only property holds the CSS numeric
   * string parsing strategy.
   */
  protected readonly Parser: Parser;

  /**
   * The {@link Numeric.Registry} read-only property holds the CSS
   * numeric registry strategy.
   */
  protected readonly Registry: Registry;

  /**
   * The {@link Numeric.Serializer} read-only property holds the CSS
   * numeric serialization strategy.
   */
  protected readonly Serializer: Serializer;

  /**
   * The {@link Numeric.Type} read-only property holds the CSS numeric
   * string type-operations strategy.
   */
  protected readonly Type: Type;

  /**
   * The {@link @positron/types#Numeric} constructor initializes a new
   * {@link @positron/types#Numeric} facade from the provided `opts`.
   *
   * @param opts - The dependency injection options for segments and factories.
   */
  public constructor(opts: NumericOpts) {
    const classes = opts.Factory(this);

    this.CSSMathClamp = classes.CSSMathClamp;
    this.CSSMathInvert = classes.CSSMathInvert;
    this.CSSMathMax = classes.CSSMathMax;
    this.CSSMathMin = classes.CSSMathMin;
    this.CSSMathNegate = classes.CSSMathNegate;
    this.CSSMathProduct = classes.CSSMathProduct;
    this.CSSMathSum = classes.CSSMathSum;
    this.CSSMathValue = classes.CSSMathValue;
    this.CSSNumericValue = classes.CSSNumericValue;
    this.CSSUnitValue = classes.CSSUnitValue;

    this.Type = new opts.Type(opts);
    this.Registry = new opts.Registry(this, opts);
    this.Comparer = new opts.Comparer(this);
    this.Converter = new opts.Converter(this, opts);
    this.NumericValue = new opts.NumericValue(this);
    this.MathValue = new opts.MathValue(this);
    this.Parser = new opts.Parser(this);
    this.Serializer = new opts.Serializer(this);

    this.CSS = new opts.CSS(this);
  }

  /**
   *
   */
  public addNumericTypes(
    type: ImplTypeMap,
    ...types: ImplTypeMap[]
  ): ImplTypeMap {
    return this.Type.addNumericTypes(type, ...types);
  }

  /**
   *
   */
  public addNumericValues(
    $this: NumNumericValue,
    ...values: NumNumberish[]
  ): NumMathSum | NumUnitValue {
    return this.NumericValue.addNumericValues($this, ...values);
  }

  /**
   *
   */
  public areEqualNumericValues(
    value1: NumNumericValue,
    value2: NumNumericValue,
  ): boolean {
    return this.Comparer.areEqualNumericValues(value1, value2);
  }

  /**
   *
   */
  public createNumericTypeFromUnit(unit: string, power?: number): ImplTypeMap {
    return this.Type.createNumericTypeFromUnit(unit, power);
  }

  /**
   *
   */
  public createNumericTypeFromUnitMap(unitMap: ImplUnitMap): ImplTypeMap {
    return this.Type.createNumericTypeFromUnitMap(unitMap);
  }

  /**
   *
   */
  public createSumValue($this: NumNumericValue): ImplSumValue {
    return this.Converter.createSumValue($this);
  }

  /**
   *
   */
  public divNumericValues(
    $this: NumNumericValue,
    ...values: NumNumberish[]
  ): NumMathProduct | NumUnitValue {
    return this.NumericValue.divNumericValues($this, ...values);
  }

  /**
   *
   */
  public equalsNumericValue(
    $this: NumNumericValue,
    ...values: NumNumberish[]
  ): boolean {
    return this.Comparer.equalsNumericValue($this, ...values);
  }

  /**
   *
   */
  public getMathClampInternalSlots(value: NumMathClamp): ImplMathClampSlots {
    return this.Registry.getMathClampInternalSlots(value);
  }

  /**
   *
   */
  public getMathUnaryInternalSlots(value: NumMathUnary): ImplMathUnarySlots {
    return this.Registry.getMathUnaryInternalSlots(value);
  }

  /**
   *
   */
  public getMathValueOperator($this: NumMathValue): NumMathOperator {
    return this.MathValue.getMathValueOperator($this);
  }

  /**
   *
   */
  public getMathVariadicInternalSlots(
    value: NumMathVariadic,
  ): ImplMathVariadicSlots {
    return this.Registry.getMathVariadicInternalSlots(value);
  }

  /**
   *
   */
  public getNumericValueInternalSlots(
    value: NumNumericValue,
  ): ImplNumericValueSlots {
    return this.Registry.getNumericValueInternalSlots(value);
  }

  /**
   *
   */
  public getNumericValueType($this: NumNumericValue): NumNumericType {
    return this.NumericValue.getNumericValueType($this);
  }

  /**
   *
   */
  public getUnitValueInternalSlots(value: NumUnitValue): ImplUnitValueSlots {
    return this.Registry.getUnitValueInternalSlots(value);
  }

  /**
   *
   */
  public initMathClamp(
    $this: NumMathClamp,
    lower: NumNumberish,
    value: NumNumberish,
    upper: NumNumberish,
  ): void {
    this.Registry.initMathClamp($this, lower, value, upper);
  }

  /**
   *
   */
  public initMathInvert($this: NumMathInvert, arg: NumNumberish): void {
    this.Registry.initMathInvert($this, arg);
  }

  /**
   *
   */
  public initMathMax($this: NumMathMax, args: readonly NumNumberish[]): void {
    this.Registry.initMathMax($this, args);
  }

  /**
   *
   */
  public initMathMin($this: NumMathMin, args: readonly NumNumberish[]): void {
    this.Registry.initMathMin($this, args);
  }

  /**
   *
   */
  public initMathNegate($this: NumMathNegate, arg: NumNumberish): void {
    this.Registry.initMathNegate($this, arg);
  }

  /**
   *
   */
  public initMathProduct(
    $this: NumMathProduct,
    args: readonly NumNumberish[],
  ): void {
    this.Registry.initMathProduct($this, args);
  }

  /**
   *
   */
  public initMathSum($this: NumMathSum, args: readonly NumNumberish[]): void {
    this.Registry.initMathSum($this, args);
  }

  /**
   *
   */
  public initUnitValue($this: NumUnitValue, value: number, unit: string): void {
    this.Registry.initUnitValue($this, value, unit);
  }

  /**
   *
   */
  public invNumericType(type: ImplTypeMap): ImplTypeMap {
    return this.Type.invNumericType(type);
  }

  /**
   *
   */
  public invNumericValue($this: NumNumericValue): NumNumericValue {
    return this.NumericValue.invNumericValue($this);
  }

  /**
   *
   */
  public maxNumericValues(
    $this: NumNumericValue,
    ...values: NumNumberish[]
  ): NumMathMax | NumUnitValue {
    return this.NumericValue.maxNumericValues($this, ...values);
  }

  /**
   *
   */
  public minNumericValues(
    $this: NumNumericValue,
    ...values: NumNumberish[]
  ): NumMathMin | NumUnitValue {
    return this.NumericValue.minNumericValues($this, ...values);
  }

  /**
   *
   */
  public mulNumericTypes(
    type: ImplTypeMap,
    ...types: ImplTypeMap[]
  ): ImplTypeMap {
    return this.Type.mulNumericTypes(type, ...types);
  }

  /**
   *
   */
  public mulNumericValues(
    $this: NumNumericValue,
    ...values: NumNumberish[]
  ): NumMathProduct | NumUnitValue {
    return this.NumericValue.mulNumericValues($this, ...values);
  }

  /**
   *
   */
  public negNumericValue($this: NumNumericValue): NumNumericValue {
    return this.NumericValue.negNumericValue($this);
  }

  /**
   *
   */
  public parse(textCss: string): NumNumericValue {
    return this.Parser.parse(textCss);
  }

  /**
   *
   */
  public rectifyNumberish(num: NumNumberish, unit?: string): NumNumericValue {
    return this.Registry.rectifyNumberish(num, unit);
  }

  /**
   *
   */
  public serializeMathValue(
    $this: NumMathValue,
    opts?: ImplSerializeMathOpts,
  ): string {
    return this.Serializer.serializeMathValue($this, opts);
  }

  /**
   *
   */
  public serializeNumericValue(
    $this: NumNumericValue,
    opts?: ImplSerializeOpts,
  ): string {
    return this.Serializer.serializeNumericValue($this, opts);
  }

  /**
   *
   */
  public serializeUnitValue(
    $this: NumUnitValue,
    opts?: ImplSerializeUnitOpts,
  ): string {
    return this.Serializer.serializeUnitValue($this, opts);
  }

  /**
   *
   */
  public setUnitValueInternalValue($this: NumUnitValue, value: number): void {
    this.Registry.setUnitValueInternalValue($this, value);
  }

  /**
   *
   */
  public subNumericValues(
    $this: NumNumericValue,
    ...values: NumNumberish[]
  ): NumMathSum | NumUnitValue {
    return this.NumericValue.subNumericValues($this, ...values);
  }

  /**
   *
   */
  public toMathSum($this: NumNumericValue, ...units: string[]): NumMathSum {
    return this.Converter.toMathSum($this, ...units);
  }

  /**
   *
   */
  public toUnitValue($this: NumNumericValue, unit: string): NumUnitValue {
    return this.Converter.toUnitValue($this, unit);
  }
}
