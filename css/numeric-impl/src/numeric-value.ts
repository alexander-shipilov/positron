import type { Instantiable, Nullish } from "@positron/utils";
import { error, never } from "@positron/utils";

import type {
  NumMathMax,
  NumMathMin,
  NumMathProduct,
  NumMathSum,
  NumMathVariadic,
  NumNumberish,
  NumNumericType,
  NumNumericValue,
  NumUnit,
  NumUnitValue,
} from "./@x/css-numeric-types";
import type { Value } from "./value/value";
import type { ValueImpl } from "./value/value-impl";
import { NumericPart } from "./part/numeric-part";
import { UNIT } from "./shared/unit";

/**
 * The {@link NumericValue} class implements arithmetic, aggregation, and type
 * inspection operations for {@link @positron/css-numeric-types#NumericValue}
 * instances.
 *
 * @public
 */
export class NumericValue extends NumericPart<ValueImpl> implements Value {
  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.addNumericValues}
   */
  public addNumericValues(
    $this: NumNumericValue,
    ...nums: NumNumberish[]
  ): NumMathSum | NumUnitValue {
    const { impl } = this;
    const values = this.rectifyMathVariadicArgs(impl.CSSMathSum, $this, nums);

    return this.collapseMathAddArgs(values) ?? new impl.CSSMathSum(...values);
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.divNumericValues}
   */
  public divNumericValues(
    $this: NumNumericValue,
    ...values: NumNumberish[]
  ): NumMathProduct | NumUnitValue {
    const { impl } = this;

    return this.mulNumericValues(
      $this,
      ...values.map((item) =>
        this.invNumericValue(impl.rectifyNumberish(item)),
      ),
    );
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.getNumericValueType}
   */
  public getNumericValueType($this: NumNumericValue): NumNumericType {
    const { type } = this.impl.getNumericValueInternalSlots($this);

    const result: NumNumericType = {};

    for (const [baseType, power] of type) {
      if (power !== 0) {
        result[baseType] = power;
      }
    }

    if (type.percentHint != null) {
      result.percentHint = type.percentHint;
    }

    return result;
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.invNumericValue}
   */
  public invNumericValue($this: NumNumericValue): NumNumericValue {
    const { impl } = this;

    if ($this instanceof impl.CSSMathInvert) {
      return impl.getMathUnaryInternalSlots($this).value;
    }

    if ($this instanceof impl.CSSUnitValue) {
      const { unit, value } = impl.getUnitValueInternalSlots($this);

      if (unit === UNIT.Number) {
        return value === 0
          ? never(error("Can't divide-by-zero", RangeError))
          : new impl.CSSUnitValue(1 / value, unit);
      }
    }

    return new impl.CSSMathInvert($this);
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.maxNumericValues}
   */
  public maxNumericValues(
    $this: NumNumericValue,
    ...nums: NumNumberish[]
  ): NumMathMax | NumUnitValue {
    const { CSSMathMax } = this.impl;

    const values = this.rectifyMathVariadicArgs(CSSMathMax, $this, nums);

    return this.collapseMathMaxArgs(values) ?? new CSSMathMax(...values);
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.minNumericValues}
   */
  public minNumericValues(
    $this: NumNumericValue,
    ...nums: NumNumberish[]
  ): NumMathMin | NumUnitValue {
    const { CSSMathMin } = this.impl;

    const values = this.rectifyMathVariadicArgs(CSSMathMin, $this, nums);

    return this.collapseMathMinArgs(values) ?? new CSSMathMin(...values);
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.mulNumericValues}
   */
  public mulNumericValues(
    $this: NumNumericValue,
    ...nums: NumNumberish[]
  ): NumMathProduct | NumUnitValue {
    const { CSSMathProduct } = this.impl;

    const values = this.rectifyMathVariadicArgs(CSSMathProduct, $this, nums);

    return this.collapseMulArgs(values) ?? new CSSMathProduct(...values);
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.negNumericValue}
   */
  public negNumericValue($this: NumNumericValue): NumNumericValue {
    const { impl } = this;

    if ($this instanceof impl.CSSMathNegate) {
      return impl.getMathUnaryInternalSlots($this).value;
    }

    if ($this instanceof impl.CSSUnitValue) {
      const slots = impl.getUnitValueInternalSlots($this);

      return new impl.CSSUnitValue(-slots.value, slots.unit);
    }

    return new impl.CSSMathNegate($this);
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.subNumericValues}
   */
  public subNumericValues(
    $this: NumNumericValue,
    ...values: NumNumberish[]
  ): NumMathSum | NumUnitValue {
    const { impl } = this;

    return this.addNumericValues(
      $this,
      ...values.map((item) =>
        this.negNumericValue(impl.rectifyNumberish(item)),
      ),
    );
  }

  /**
   * The {@link NumericValue.collapseMathAddArgs} method collapses `values`
   * into a single {@link @positron/css-numeric-types#UnitValue} when all items
   * share the same unit.
   *
   * @param values - The rectified operands to sum.
   *
   * @returns A combined {@link @positron/css-numeric-types#UnitValue}, or
   * `null` if not collapsible.
   */
  protected collapseMathAddArgs(
    values: readonly [NumNumericValue, ...NumNumericValue[]],
  ): Nullish<NumUnitValue> {
    return this.collapseSameUnitArgs(values, (acc, value) => acc + value);
  }

  /**
   * The {@link NumericValue.collapseMathMaxArgs} method collapses `values`
   * into a single {@link @positron/css-numeric-types#UnitValue} when all items
   * share the same unit.
   *
   * @param values - The rectified operands to compare.
   *
   * @returns The maximum {@link @positron/css-numeric-types#UnitValue}, or
   * `null` if not collapsible.
   */
  protected collapseMathMaxArgs(
    values: readonly [NumNumericValue, ...NumNumericValue[]],
  ): Nullish<NumUnitValue> {
    return this.collapseSameUnitArgs(values, Math.max);
  }

  /**
   * The {@link NumericValue.collapseMathMinArgs} method collapses `values`
   * into a single {@link @positron/css-numeric-types#UnitValue} when all items
   * share the same unit.
   *
   * @param values - The rectified operands to compare.
   *
   * @returns The minimum {@link @positron/css-numeric-types#UnitValue}, or
   * `null` if not collapsible.
   */
  protected collapseMathMinArgs(
    values: readonly [NumNumericValue, ...NumNumericValue[]],
  ): Nullish<NumUnitValue> {
    return this.collapseSameUnitArgs(values, Math.min);
  }

  /**
   * The {@link NumericValue.collapseMulArgs} method collapses `values`
   * into a single {@link @positron/css-numeric-types#UnitValue} when at most
   * one operand has a unit.
   *
   * @param values - The rectified operands to multiply.
   *
   * @returns The product {@link @positron/css-numeric-types#UnitValue}, or
   * `null` if not collapsible.
   */
  protected collapseMulArgs(
    values: readonly [NumNumericValue, ...NumNumericValue[]],
  ): Nullish<NumUnitValue> {
    const { impl } = this;
    const { CSSUnitValue } = impl;

    let result = 1;
    let unit: NumUnit = UNIT.Number;

    for (const item of values) {
      if (item instanceof CSSUnitValue) {
        const { unit: itemUnit, value: itemValue } =
          impl.getUnitValueInternalSlots(item);

        if (unit === UNIT.Number || itemUnit === UNIT.Number) {
          result *= itemValue;

          if (unit === UNIT.Number) {
            unit = itemUnit;
          }

          continue;
        }
      }

      return null;
    }

    return new CSSUnitValue(result, unit);
  }

  /**
   * The {@link NumericValue.collapseSameUnitArgs} method reduces `values` with
   * `reducer` when every item is a {@link
   * @positron/css-numeric-types#UnitValue} with the same unit.
   *
   * @param values - The rectified operands to reduce.
   *
   * @param reducer - The left-to-right numeric reduction function.
   *
   * @returns The reduced {@link @positron/css-numeric-types#UnitValue}, or
   * `null` if units differ.
   */
  protected collapseSameUnitArgs(
    values: readonly [NumNumericValue, ...NumNumericValue[]],
    reducer: (acc: number, value: number) => number,
  ): Nullish<NumUnitValue> {
    const { impl } = this;
    const { CSSUnitValue } = impl;

    if (values[0] instanceof CSSUnitValue) {
      let { unit, value: result } = impl.getUnitValueInternalSlots(values[0]);

      for (let i = 1; i < values.length; i++) {
        const item = values[i];

        if (item instanceof CSSUnitValue) {
          const { unit: itemUnit, value: itemValue } =
            impl.getUnitValueInternalSlots(item);

          if (itemUnit === unit) {
            result = reducer(result, itemValue);
            unit = itemUnit;

            continue;
          }
        }

        return null;
      }

      return new CSSUnitValue(result, unit);
    }

    return null;
  }

  /**
   * The {@link NumericValue.rectifyMathVariadicArgs} method flattens `$this`
   * when it matches `MathVariadic` and rectifies all trailing `nums`.
   *
   * @param MathVariadic - The variadic math constructor to unwrap.
   *
   * @param $this - The leading numeric value.
   *
   * @param nums - Additional numberish arguments.
   *
   * @returns A non-empty tuple of rectified
   * {@link @positron/css-numeric-types#NumericValue} items.
   */
  protected rectifyMathVariadicArgs(
    MathVariadic: Instantiable<NumMathVariadic>,
    $this: NumNumericValue,
    nums: NumNumberish[],
  ): [NumNumericValue, ...NumNumericValue[]] {
    const { impl } = this;
    const args: [NumNumericValue, ...NumNumericValue[]] =
      $this instanceof MathVariadic
        ? [...impl.getMathVariadicInternalSlots($this).values]
        : [$this];

    for (const num of nums) {
      args.push(impl.rectifyNumberish(num));
    }

    return args;
  }
}
