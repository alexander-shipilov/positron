import type { MathSum } from "@positron/css-numeric-types";
import {
  assert,
  assertNonNullish,
  error,
  isNonEmptyArray,
  isNumber,
  never,
} from "@positron/utils";

import type {
  ImplMathClampSlots,
  ImplMathUnarySlots,
  ImplMathVariadicSlots,
  ImplNumericValueSlots,
  ImplTypeMap,
  ImplUnitValueSlots,
} from "./@x/css-numeric-impl-types";
import type {
  NumMathClamp,
  NumMathInvert,
  NumMathMax,
  NumMathMin,
  NumMathNegate,
  NumMathProduct,
  NumMathUnary,
  NumMathVariadic,
  NumNumberish,
  NumNumericValue,
  NumUnitValue,
} from "./@x/css-numeric-types";
import type { Registry } from "./registry/registry";
import type { RegistryImpl } from "./registry/registry-impl";
import type { RegistryOpts } from "./registry/registry-opts";
import type { Storage } from "./storage/storage";
import { NumericPart } from "./part/numeric-part";
import { toDouble } from "./shared/to-double";
import { UNIT } from "./shared/unit";
import { Units } from "./shared/units";

/**
 * The {@link NumericRegistry} class manages `WeakMap`-backed internal slots
 * and value rectification for CSS Typed OM numeric instances.
 *
 * @public
 */
export class NumericRegistry
  extends NumericPart<RegistryImpl>
  implements Registry
{
  /**
   * Bound reducer delegating to {@link NumericRegistry.initMathVariadic}.
   */
  protected addNumericTypes = (type1: ImplTypeMap, type2: ImplTypeMap) =>
    this.impl.addNumericTypes(type1, type2);

  /**
   * Bound reducer delegating to {@link NumericRegistry.initMathUnary}.
   */
  protected invNumericType = (type: ImplTypeMap) =>
    this.impl.invNumericType(type);

  /**
   * Bound reducer delegating to {@link NumericRegistry.initMathVariadic}.
   */
  protected mulNumericTypes = (type1: ImplTypeMap, type2: ImplTypeMap) =>
    this.impl.mulNumericTypes(type1, type2);

  readonly #storage: Storage<NumNumericValue, ImplNumericValueSlots>;

  /**
   * The {@link NumericRegistry} constructor initializes the registry segment
   * with the provided implementation facade and slot storage options.
   *
   * @param impl - The implementation instance to bind.
   *
   * @param opts - Configuration options providing `Storage`.
   */
  public constructor(impl: RegistryImpl, opts: RegistryOpts) {
    super(impl);

    this.#storage = new opts.Storage();
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.getMathClampInternalSlots}
   */
  public getMathClampInternalSlots(value: NumMathClamp): ImplMathClampSlots {
    return this.getInternalSlots(value);
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.getMathUnaryInternalSlots}
   */
  public getMathUnaryInternalSlots(value: NumMathUnary): ImplMathUnarySlots {
    return this.getInternalSlots(value);
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.getMathVariadicInternalSlots}
   */
  public getMathVariadicInternalSlots(
    value: NumMathVariadic,
  ): ImplMathVariadicSlots {
    return this.getInternalSlots(value);
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.getNumericValueInternalSlots}
   */
  public getNumericValueInternalSlots(
    value: NumNumericValue,
  ): ImplNumericValueSlots {
    return this.getInternalSlots(value);
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.getUnitValueInternalSlots}
   */
  public getUnitValueInternalSlots(value: NumUnitValue): ImplUnitValueSlots {
    return this.getInternalSlots(value);
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.initMathClamp}
   */
  public initMathClamp(
    $this: NumMathClamp,
    lowerArg: NumNumberish,
    valueArg: NumNumberish,
    upperArg: NumNumberish,
  ): void {
    const lower = this.rectifyNumberish(lowerArg);
    const value = this.rectifyNumberish(valueArg);
    const upper = this.rectifyNumberish(upperArg);

    const type = this.impl.addNumericTypes(
      this.getInternalSlots(lower).type,
      this.getInternalSlots(value).type,
      this.getInternalSlots(upper).type,
    );

    this.setInternalSlots($this, { lower, type, upper, value });
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.initMathInvert}
   */
  public initMathInvert($this: NumMathInvert, arg: NumNumberish): void {
    this.initMathUnary($this, arg, this.invNumericType);
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.initMathMax}
   */
  public initMathMax($this: NumMathMax, args: readonly NumNumberish[]): void {
    this.initMathVariadic($this, args, this.addNumericTypes);
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.initMathMin}
   */
  public initMathMin($this: NumMathMin, args: readonly NumNumberish[]): void {
    this.initMathVariadic($this, args, this.addNumericTypes);
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.initMathNegate}
   */
  public initMathNegate($this: NumMathNegate, arg: NumNumberish): void {
    this.initMathUnary($this, arg);
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.initMathProduct}
   */
  public initMathProduct(
    $this: NumMathProduct,
    args: readonly NumNumberish[],
  ): void {
    this.initMathVariadic($this, args, this.mulNumericTypes);
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.initMathSum}
   */
  public initMathSum($this: MathSum, args: readonly NumNumberish[]): void {
    this.initMathVariadic($this, args, this.addNumericTypes);
  }

  /**
   * The {@link NumericRegistry.initMathUnary} method rectifies `arg`, computes
   * its resulting type via `typeReducer`, and registers the internal slots of
   * `$this`.
   */
  public initMathUnary(
    $this: NumMathUnary,
    arg: NumNumberish,
    typeReducer?: (type: ImplTypeMap) => ImplTypeMap,
  ): void {
    const value = this.rectifyNumberish(arg);
    const { type } = this.getInternalSlots(value);

    this.setInternalSlots($this, {
      type: typeReducer ? typeReducer(type) : type,
      value,
    });
  }

  /**
   * The {@link NumericRegistry.initMathVariadic} method validates that `args`
   * is non-empty, rectifies each operand, reduces their types via
   * `typeReducer`, and registers the internal slots of `$this`.
   */
  public initMathVariadic(
    $this: NumMathVariadic,
    args: readonly NumNumberish[],
    typeReducer: (type1: ImplTypeMap, type2: ImplTypeMap) => ImplTypeMap,
  ): void {
    assert(args, isNonEmptyArray, () =>
      error("Arguments can't be empty", SyntaxError),
    );

    const values: [NumNumericValue, ...NumNumericValue[]] = [
      this.rectifyNumberish(args[0]),
    ];

    let type = this.getInternalSlots(values[0]).type;

    for (let i = 1; i < args.length; i++) {
      const value = this.rectifyNumberish(args[i]);

      type = typeReducer(type, this.getInternalSlots(value).type);
      values.push(value);
    }

    this.setInternalSlots($this, { type, values: Object.freeze(values) });
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.initUnitValue}
   */
  public initUnitValue(
    $this: NumUnitValue,
    value: number,
    unitLike: string,
  ): void {
    const unit = assertNonNullish(Units.toUnit(unitLike), () =>
      error("Invalid unit", TypeError),
    );

    this.setInternalSlots($this, {
      type: this.impl.createNumericTypeFromUnit(unit),
      unit: unit,
      value: toDouble(value),
    });
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.rectifyNumberish}
   */
  public rectifyNumberish(
    num: NumNumberish,
    unit: string = UNIT.Number,
  ): NumNumericValue {
    if (isNumber(num)) {
      return new this.impl.CSSUnitValue(num, unit);
    }

    return this.#storage.has(num)
      ? num
      : never(error("Invalid implementation", ReferenceError));
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.setUnitValueInternalValue}
   */
  public setUnitValueInternalValue($this: NumUnitValue, value: number): void {
    this.getInternalSlots($this).value = toDouble(value);
  }

  protected getInternalSlots(value: NumMathClamp): ImplMathClampSlots;
  protected getInternalSlots(value: NumMathUnary): ImplMathUnarySlots;
  protected getInternalSlots(value: NumMathVariadic): ImplMathVariadicSlots;
  protected getInternalSlots(value: NumUnitValue): ImplUnitValueSlots;
  protected getInternalSlots(value: NumNumericValue): ImplNumericValueSlots;
  protected getInternalSlots(value: never): unknown {
    return this.#storage.get(value, () =>
      never(error("Entity is not registered", ReferenceError)),
    );
  }

  protected hasInternalSlots($this: NumNumericValue): boolean {
    return this.#storage.has($this);
  }

  protected setInternalSlots(
    $this: NumMathClamp,
    internal: ImplMathClampSlots,
  ): void;
  protected setInternalSlots(
    $this: NumMathUnary,
    internal: ImplMathUnarySlots,
  ): void;
  protected setInternalSlots(
    $this: NumMathVariadic,
    internal: ImplMathVariadicSlots,
  ): void;
  protected setInternalSlots(
    $this: NumUnitValue,
    internal: ImplUnitValueSlots,
  ): void;
  protected setInternalSlots($this: NumNumericValue, internal: never): void {
    if (this.hasInternalSlots($this)) {
      return never(error("Entity already registered", ReferenceError));
    }

    this.#storage.get($this, () => internal);
  }
}
