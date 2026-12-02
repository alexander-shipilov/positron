import {
  assert,
  assertNonNullish,
  assertTrue,
  error,
  isNonEmptyArray,
  never,
} from "@positron/utils";

import type {
  ImplSumValue,
  ImplSumValueEntry,
  ImplTypeMap,
} from "./@x/css-numeric-impl-types";
import type {
  NumMathClamp,
  NumMathInvert,
  NumMathMax,
  NumMathMin,
  NumMathNegate,
  NumMathProduct,
  NumMathSum,
  NumNumericValue,
  NumUnit,
  NumUnitValue,
} from "./@x/css-numeric-types";
import type { Converter } from "./converter/converter";
import type { ConverterImpl } from "./converter/converter-impl";
import type { ConverterOpts } from "./converter/converter-opts";
import type { UnitMapClass } from "./unit-map/unit-map-class";
import { NumericPart } from "./part/numeric-part";
import { UNIT } from "./shared/unit";
import { Units } from "./shared/units";

/**
 * The {@link NumericConverter} class implements unit conversion and sum-value
 * reduction algorithms for {@link @positron/css-numeric-types#NumericValue}
 * instances.
 *
 * @public
 */
export class NumericConverter
  extends NumericPart<ConverterImpl>
  implements Converter
{
  protected readonly UnitMap: UnitMapClass;

  /**
   * The {@link NumericConverter} constructor initializes the converter segment
   * with the provided implementation facade and options.
   *
   * @param impl - The implementation instance to bind.
   *
   * @param opts - Configuration options providing `UnitMap`.
   */
  public constructor(impl: ConverterImpl, opts: ConverterOpts) {
    super(impl);

    this.UnitMap = opts.UnitMap;
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.createSumValue}
   */
  public createSumValue($this: NumNumericValue): ImplSumValue {
    const { impl } = this;

    switch (true) {
      case $this instanceof impl.CSSMathClamp:
        return this.createSumValueFromMathClamp($this);
      case $this instanceof impl.CSSMathInvert:
        return this.createSumValueFromMathInvert($this);
      case $this instanceof impl.CSSMathMax:
        return this.createSumValueFromMathMaxMin($this, Math.max);
      case $this instanceof impl.CSSMathMin:
        return this.createSumValueFromMathMaxMin($this, Math.min);
      case $this instanceof impl.CSSMathNegate:
        return this.createSumValueFromMathNegate($this);
      case $this instanceof impl.CSSMathProduct:
        return this.createSumValueFromMathProduct($this);
      case $this instanceof impl.CSSMathSum:
        return this.createSumValueFromMathSum($this);
      case $this instanceof impl.CSSUnitValue:
        return this.createSumValueFromUnitValue($this);
      default:
        return never("Unknown value");
    }
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.toMathSum}
   */
  public toMathSum($this: NumNumericValue, ...units: string[]): NumMathSum {
    const { CSSMathSum } = this.impl;
    const targetUnits = units.map((unit) => this.parseNumericUnit(unit));

    const values = this.createSumValue($this).map((item) =>
      this.createUnitValueFromSumItem(item),
    );

    if (targetUnits.length === 0) {
      values.sort((a, b) => (a.unit < b.unit ? -1 : a.unit > b.unit ? 1 : 0));

      return new CSSMathSum(...values);
    }

    return new CSSMathSum(...this.collectMathSumValues(values, targetUnits));
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.toUnitValue}
   */
  public toUnitValue($this: NumNumericValue, unit: string): NumUnitValue {
    const targetUnit = this.parseNumericUnit(unit);
    const item = this.createSumValueItem($this);

    return this.convertUnitValue(
      this.createUnitValueFromSumItem(item),
      targetUnit,
    );
  }

  /**
   * The {@link NumericConverter.collectMathSumValues} method accumulates
   * `values` into {@link @positron/css-numeric-types#UnitValue} instances
   * matching `targetUnits`.
   *
   * @param values - The materialized canonical unit values from `$this`.
   *
   * @param targetUnits - The ordered list of requested target units.
   *
   * @returns An array of {@link @positron/css-numeric-types#UnitValue} objects
   * corresponding to `targetUnits`.
   *
   * @throws `TypeError` If any term in `values` is incompatible with all
   * `targetUnits`.
   */
  protected collectMathSumValues(
    values: readonly NumUnitValue[],
    targetUnits: readonly NumUnit[],
  ): NumUnitValue[] {
    const { impl } = this;
    const remaining = [...values];
    const result: NumUnitValue[] = [];

    for (const targetUnit of targetUnits) {
      let total = 0;

      for (let i = 0; i < remaining.length;) {
        const current = remaining[i];
        const currentUnit = impl.getUnitValueInternalSlots(current).unit;

        if (Units.areCompatibleUnits(currentUnit, targetUnit)) {
          total += impl.getUnitValueInternalSlots(
            this.convertUnitValue(current, targetUnit),
          ).value;

          remaining.splice(i, 1);
        } else {
          i++;
        }
      }

      result.push(new impl.CSSUnitValue(total, targetUnit));
    }

    assertTrue(remaining.length === 0, () =>
      error("Cannot convert to requested units", TypeError),
    );

    return result;
  }

  /**
   * The {@link NumericConverter.convertUnitValue} method converts a single
   * {@link @positron/css-numeric-types#UnitValue} into `targetUnit`.
   *
   * @param item - The source {@link @positron/css-numeric-types#UnitValue}.
   *
   * @param targetUnit - The target
   * {@link @positron/css-numeric-types#Unit}.
   *
   * @returns A new {@link @positron/css-numeric-types#UnitValue} expressed in
   * `targetUnit`.
   *
   * @throws `TypeError` If `item` cannot be converted to `targetUnit`.
   */
  protected convertUnitValue(
    item: NumUnitValue,
    targetUnit: NumUnit,
  ): NumUnitValue {
    const { impl } = this;
    const { unit, value } = impl.getUnitValueInternalSlots(item);

    if (unit === targetUnit) {
      return new impl.CSSUnitValue(value, targetUnit);
    }

    if (Units.areCompatibleUnits(unit, targetUnit)) {
      const [canonicalValue] = Units.toCanonical(value, unit);

      return this.createUnitValueFromPair(
        Units.toCompatible(canonicalValue, targetUnit),
      );
    }

    return never(error("Incompatible units", TypeError));
  }

  /**
   * The {@link NumericConverter.createSumValueFromMathClamp} method converts a
   * {@link @positron/css-numeric-types#MathClamp} node into a
   * {@link @positron/css-numeric-impl-types#SumValue} by evaluating
   * `max(lower, min(value, upper))`.
   *
   * @remarks
   * CSS Typed OM Level 1 does not define a `CSSMathClamp` branch in
   * {@link https://w3.org}.
   *
   * Per CSS Values 4 (`clamp(min, val, max) = max(min, min(val, max))`), all
   * three operands must resolve to single-item sum values with identical
   * unit maps.
   *
   * @param $this - The clamp expression to convert.
   *
   * @returns A single-item {@link @positron/css-numeric-impl-types#SumValue}.
   *
   * @throws `TypeError` If any operand cannot resolve to a single sum item or
   * if the operands have incompatible unit maps.
   */
  protected createSumValueFromMathClamp($this: NumMathClamp): ImplSumValue {
    const { lower, upper, value } = this.impl.getMathClampInternalSlots($this);

    const lowerItem = this.createSumValueItem(lower);
    const valueItem = this.createSumValueItem(value);
    const upperItem = this.createSumValueItem(upper);

    assertTrue(
      lowerItem.units.equals(valueItem.units) &&
        lowerItem.units.equals(upperItem.units),
      () => error("Cannot create a sum value", TypeError),
    );

    return [
      this.getMaxMinSumItem(
        lowerItem,
        this.getMaxMinSumItem(valueItem, upperItem, Math.min),
        Math.max,
      ),
    ];
  }

  /**
   * The {@link NumericConverter.createSumValueFromMathInvert} method creates a
   * sum value from a {@link @positron/css-numeric-types#MathInvert} expression.
   *
   * @remarks
   *
   * {@link https://www.w3.org/TR/css-typed-om-1/#create-a-sum-value}
   *
   * @param $this - The invert expression to convert.
   *
   * @returns A {@link @positron/css-numeric-impl-types#SumValue} with
   * inverted value and negated unit powers.
   *
   * @throws `TypeError` If the inner sum value has more than one term.
   */
  protected createSumValueFromMathInvert($this: NumMathInvert): ImplSumValue {
    const values = this.createSumValue(
      this.impl.getMathUnaryInternalSlots($this).value,
    );

    assertTrue(values.length === 1 && values[0].value !== 0, () =>
      error("Cannot create sum value", TypeError),
    );

    return [
      {
        units: new this.UnitMap(
          [...values[0].units].map(([unit, power]) => [unit, -power]),
        ),
        value: 1 / values[0].value,
      },
    ];
  }

  /**
   * The {@link NumericConverter.createSumValueFromMathMaxMin} method creates a
   * sum value from a {@link @positron/css-numeric-types#MathMax} or
   * {@link @positron/css-numeric-types#MathMin} expressions.
   *
   * @remarks
   *
   * {@link https://www.w3.org/TR/css-typed-om-1/#create-a-sum-value}
   *
   * @param $this - The `max()` or `min()` expression to convert.
   *
   * @param maxmin - The max/min function: `Math.max()` or `Math.min()`
   *
   * @returns A {@link @positron/css-numeric-impl-types#SumValue}
   * containing the maximum / minimum single-term entry.
   *
   * @throws `TypeError` If operands have multiple terms or mismatched unit
   * maps.
   */
  protected createSumValueFromMathMaxMin(
    $this: NumMathMax | NumMathMin,
    maxmin: (value1: number, value2: number) => number,
  ): ImplSumValue {
    return [
      this.impl
        .getMathVariadicInternalSlots($this)
        .values.map((item) => this.createSumValueItem(item))
        .reduce((max, arg) => {
          assertTrue(arg.units.equals(max.units), () =>
            error("Cannot create a sum value", TypeError),
          );

          return this.getMaxMinSumItem(arg, max, maxmin);
        }),
    ];
  }

  /**
   * The {@link NumericConverter.createSumValueFromMathNegate} method creates a
   * sum value from a {@link @positron/css-numeric-types#MathNegate} expression.
   *
   * @remarks
   *
   * {@link https://www.w3.org/TR/css-typed-om-1/#create-a-sum-value}
   *
   * @param $this - The negate expression to convert.
   *
   * @returns A {@link @positron/css-numeric-impl-types#SumValue} with
   * negated item values.
   */
  protected createSumValueFromMathNegate($this: NumMathNegate): ImplSumValue {
    return this.createSumValue(
      this.impl.getMathUnaryInternalSlots($this).value,
    ).map(({ units, value }) => ({ units, value: -value })) as [
      ImplSumValueEntry,
      ...ImplSumValueEntry[],
    ];
  }

  /**
   * The {@link NumericConverter.createSumValueFromMathProduct} method creates
   * a sum value from a {@link @positron/css-numeric-types#MathProduct}
   * expression.
   *
   * @remarks
   *
   * {@link https://www.w3.org/TR/css-typed-om-1/#create-a-sum-value}
   *
   * @param $this - The product expression to convert.
   *
   * @returns A {@link @positron/css-numeric-impl-types#SumValue}
   * expanded across all product operands.
   */
  protected createSumValueFromMathProduct($this: NumMathProduct): ImplSumValue {
    const { values } = this.impl.getMathVariadicInternalSlots($this);

    let result: ImplSumValueEntry[] = [{ units: new this.UnitMap(), value: 1 }];

    for (const item of values) {
      const nextValues = this.createSumValue(item);
      const temp: ImplSumValueEntry[] = [];

      for (const item1 of result) {
        for (const item2 of nextValues) {
          temp.push({
            units: item1.units.mul(item2.units),
            value: item1.value * item2.value,
          });
        }
      }

      result = temp;
    }

    return isNonEmptyArray(result)
      ? result
      : never(error("Cannot create a sum value", TypeError));
  }

  /**
   * The {@link NumericConverter.createSumValueFromMathSum} method creates a
   * sum
   * value from a {@link @positron/css-numeric-types#MathSum} expression.
   *
   * @remarks
   *
   * {@link https://www.w3.org/TR/css-typed-om-1/#create-a-sum-value}
   *
   * @param $this - The sum expression to convert.
   *
   * @returns A {@link @positron/css-numeric-impl-types#SumValue} with
   * like unit maps combined.
   *
   * @throws `TypeError` If the combined terms do not form a valid numeric
   * type.
   */
  protected createSumValueFromMathSum($this: NumMathSum): ImplSumValue {
    const { impl } = this;
    const result: ImplSumValueEntry[] = [];

    for (const item of impl.getMathVariadicInternalSlots($this).values) {
      for (const subvalue of this.createSumValue(item)) {
        const index = result.findIndex(({ units }) =>
          units.equals(subvalue.units),
        );

        if (index === -1) {
          result.push(subvalue);
        } else {
          result[index] = {
            units: result[index].units,
            value: result[index].value + subvalue.value,
          };
        }
      }
    }

    if (isNonEmptyArray(result)) {
      impl.addNumericTypes(
        ...(result.map(({ units }) =>
          impl.createNumericTypeFromUnitMap(units),
        ) as [ImplTypeMap, ...ImplTypeMap[]]),
      );

      return result;
    }

    return never(error("Cannot create a sum value", TypeError));
  }

  /**
   * The {@link NumericConverter.createSumValueFromUnitValue} method creates a
   * sum value from a {@link @positron/css-numeric-types#UnitValue} object.
   *
   * @remarks
   *
   * {@link https://www.w3.org/TR/css-typed-om-1/#create-a-sum-value}
   *
   * @param $this - The unit value to convert.
   *
   * @returns A single-element
   * {@link @positron/css-numeric-impl-types#SumValue} normalized to its
   * canonical unit when compatible.
   */
  protected createSumValueFromUnitValue($this: NumUnitValue): ImplSumValue {
    const { impl } = this;
    let { unit, value } = impl.getUnitValueInternalSlots($this);

    if (Units.isCompatibleUnit(unit) && !Units.isCanonicalUnit(unit)) {
      [value, unit] = Units.toCanonical(value, unit);
    }

    return unit === UNIT.Number
      ? [{ units: new this.UnitMap(), value }]
      : [{ units: new this.UnitMap([[unit, 1]]), value }];
  }

  /**
   * The {@link NumericConverter.createSumValueItem} method converts `$this`
   * into a {@link @positron/css-numeric-impl-types#SumValue} and asserts
   * that it contains a single item.
   *
   * @param $this - The numeric value to convert.
   *
   * @returns The sole {@link @positron/css-numeric-impl-types#SumValueEntry}.
   *
   * @throws `TypeError` If the resulting sum contains more than one item.
   */
  protected createSumValueItem($this: NumNumericValue): ImplSumValueEntry {
    return assert(
      this.createSumValue($this),
      ({ length }) => length === 1,
      () => error("Cannot create a sum value", TypeError),
    )[0];
  }

  /**
   * The {@link NumericConverter.createUnitValueFromPair} method creates a
   * {@link @positron/css-numeric-types#UnitValue} from a numeric value and
   * unit tuple.
   *
   * @remarks
   * See
   * https://www.w3.org/TR/css-typed-om-1/#create-a-cssunitvalue-from-a-pair.
   *
   * @param pair - A tuple `[num, unit]` specifying value and unit identifier.
   *
   * @returns A new {@link @positron/css-numeric-types#UnitValue} instance.
   */
  protected createUnitValueFromPair(
    pair: [num: number, unit: NumUnit],
  ): NumUnitValue {
    return new this.impl.CSSUnitValue(pair[0], pair[1]);
  }

  /**
   * The {@link NumericConverter.createUnitValueFromSumItem} method creates a
   * {@link @positron/css-numeric-types#UnitValue} from a single
   * {@link @positron/css-numeric-impl-types#SumValueEntry} .
   *
   * @remarks
   *
   * {@link https://www.w3.org/TR/css-typed-om-1/#create-a-cssunitvalue-from-a-sum-value-item}
   *
   * @param item - The sum item to materialize as a unit value.
   *
   * @returns A new {@link @positron/css-numeric-types#UnitValue} instance.
   *
   * @throws `TypeError` If `item.units` has more than one entry or an
   * exponent other than `1`.
   */
  protected createUnitValueFromSumItem(item: ImplSumValueEntry): NumUnitValue {
    const { impl } = this;
    const { units, value } = item;

    if (units.size === 0) {
      return new impl.CSSUnitValue(value, UNIT.Number);
    }

    if (units.size === 1) {
      const [unit, power] = [...units][0];

      if (power === 1) {
        return new impl.CSSUnitValue(value, unit);
      }
    }

    return never(error("Cannot create a sum value", TypeError));
  }

  /**
   * The {@link NumericConverter.getMaxMinSumItem} method selects the
   * winning {@link @positron/css-numeric-impl-types#SumValueEntry} using
   * `maxmin`, propagating `NaN` when present.
   *
   * @param item1 - The candidate sum item.
   *
   * @param item2 - The accumulated sum item.
   *
   * @param maxmin - The comparison function (`Math.max` or `Math.min`).
   *
   * @returns The selected
   * {@link @positron/css-numeric-impl-types#SumValueEntry}.
   */
  protected getMaxMinSumItem(
    item1: ImplSumValueEntry,
    item2: ImplSumValueEntry,
    maxmin: (value1: number, value2: number) => number,
  ) {
    const { value: value1 } = item1;

    return maxmin(value1, item2.value) === value1 || Number.isNaN(value1)
      ? item1
      : item2;
  }

  /**
   * The {@link NumericConverter.parseNumericUnit} method normalizes a unit
   * string into a {@link @positron/css-numeric-types#Unit}.
   *
   * @param unitLike - The raw unit identifier or `"%"`.
   *
   * @returns The normalized {@link @positron/css-numeric-types#Unit}.
   *
   * @throws `SyntaxError` If `unitLike` is not a valid unit identifier.
   */
  protected parseNumericUnit(unitLike: string): NumUnit {
    return assertNonNullish(Units.toUnit(unitLike), () =>
      error(`Invalid unit: ${unitLike}`, SyntaxError),
    );
  }
}
