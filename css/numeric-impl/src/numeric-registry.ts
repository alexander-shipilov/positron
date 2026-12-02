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
 * @public
 */
export class NumericRegistry
  extends NumericPart<RegistryImpl>
  implements Registry
{
  /**
   *
   */
  protected addNumericTypes = (type1: ImplTypeMap, type2: ImplTypeMap) =>
    this.impl.addNumericTypes(type1, type2);

  /**
   *
   */
  protected invNumericType = (type: ImplTypeMap) =>
    this.impl.invNumericType(type);

  /**
   *
   */
  protected mulNumericTypes = (type1: ImplTypeMap, type2: ImplTypeMap) =>
    this.impl.mulNumericTypes(type1, type2);

  /**
   *
   */
  readonly #storage: Storage<NumNumericValue, ImplNumericValueSlots>;

  /**
   *
   */
  public constructor(impl: RegistryImpl, opts: RegistryOpts) {
    super(impl);

    this.#storage = new opts.Storage();
  }

  /**
   *
   */
  public getMathClampInternalSlots(value: NumMathClamp): ImplMathClampSlots {
    return this.getInternalSlots(value);
  }

  /**
   *
   */
  public getMathUnaryInternalSlots(value: NumMathUnary): ImplMathUnarySlots {
    return this.getInternalSlots(value);
  }

  /**
   *
   */
  public getMathVariadicInternalSlots(
    value: NumMathVariadic,
  ): ImplMathVariadicSlots {
    return this.getInternalSlots(value);
  }

  /**
   *
   */
  public getNumericValueInternalSlots(
    value: NumNumericValue,
  ): ImplNumericValueSlots {
    return this.getInternalSlots(value);
  }

  /**
   *
   */
  public getUnitValueInternalSlots(value: NumUnitValue): ImplUnitValueSlots {
    return this.getInternalSlots(value);
  }

  /**
   *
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
   *
   */
  public initMathInvert($this: NumMathInvert, arg: NumNumberish): void {
    this.initMathUnary($this, arg, this.invNumericType);
  }

  /**
   *
   */
  public initMathMax($this: NumMathMax, args: readonly NumNumberish[]): void {
    this.initMathVariadic($this, args, this.addNumericTypes);
  }

  /**
   *
   */
  public initMathMin($this: NumMathMin, args: readonly NumNumberish[]): void {
    this.initMathVariadic($this, args, this.addNumericTypes);
  }

  /**
   *
   */
  public initMathNegate($this: NumMathNegate, arg: NumNumberish): void {
    this.initMathUnary($this, arg);
  }

  /**
   *
   */
  public initMathProduct(
    $this: NumMathProduct,
    args: readonly NumNumberish[],
  ): void {
    this.initMathVariadic($this, args, this.mulNumericTypes);
  }

  /**
   *
   */
  public initMathSum($this: MathSum, args: readonly NumNumberish[]): void {
    this.initMathVariadic($this, args, this.addNumericTypes);
  }

  /**
   *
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
   *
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
