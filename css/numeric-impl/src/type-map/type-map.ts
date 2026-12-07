import type { Nullish } from "@positron/utils";
import { isSameInstance } from "@positron/utils";

import type { ImplTypeMap } from "../@x/css-numeric-impl-types";
import type { NumPercentHint, NumUnitType } from "../@x/css-numeric-types";
import type { Power } from "../shared/power";
import { toPower } from "../shared/to-power";
import { UNIT_TYPE } from "../shared/unit-type";
import { UNIT_TYPES } from "../shared/unit-types";
import { UNIT_TYPES_NO_PERCENT } from "../shared/unit-types-no-percent";

import type { TypeMapEntries } from "./type-map-entries";

const ZERO_POWER = toPower(0);

/**
 * The {@link TypeMap} class represents a mutable CSS Typed OM numeric
 * type map storing integer exponents for each base type and an optional
 * percent hint.
 *
 * {@link https://www.w3.org/TR/css-typed-om-1/#cssnumericvalue-type}
 *
 * @privateRemarks
 * For optimization purposes {@link TypeMap} is stored as a plain object
 * containing all base types initialized to `0` by default.
 *
 * @public
 */
export class TypeMap implements ImplTypeMap, TypeMapEntries {
  /**
   * The {@link TypeMap.percentHint} property holds the hinted base type
   * to which percentages resolve, or `null` if unhinted.
   */
  public percentHint: Nullish<NumPercentHint>;

  /**
   * The {@link TypeMap.angle} property holds the integer exponent of the
   * `<angle>` base type.
   */
  public [UNIT_TYPE.AngleType]: Power = ZERO_POWER;

  /**
   * The {@link TypeMap.flex} property holds the integer exponent of the
   * `<flex>` base type.
   */
  public [UNIT_TYPE.FlexType]: Power = ZERO_POWER;

  /**
   * The {@link TypeMap.frequency} property holds the integer exponent of
   * the `<frequency>` base type.
   */
  public [UNIT_TYPE.FrequencyType]: Power = ZERO_POWER;

  /**
   * The {@link TypeMap.length} property holds the integer exponent of the
   * `<length>` base type.
   */
  public [UNIT_TYPE.LengthType]: Power = ZERO_POWER;

  /**
   * The {@link TypeMap.percent} property holds the integer exponent of
   * the `<percentage>` base type.
   */
  public [UNIT_TYPE.PercentType]: Power = ZERO_POWER;

  /**
   * The {@link TypeMap.resolution} property holds the integer exponent of
   * the `<resolution>` base type.
   */
  public [UNIT_TYPE.ResolutionType]: Power = ZERO_POWER;

  /**
   * The {@link TypeMap.time} property holds the integer exponent of the
   * `<time>` base type.
   */
  public [UNIT_TYPE.TimeType]: Power = ZERO_POWER;

  /**
   *
   */
  public get size(): number {
    return UNIT_TYPES.length;
  }

  /**
   * The {@link TypeMap} constructor creates a new numeric type from
   * optional base type entries and a percent hint.
   *
   * @param entries - The initial base type exponents.
   *
   * @param percentHint - The initial percent hint, defaulting to `null`.
   */
  public constructor(
    entries: Readonly<Partial<TypeMapEntries>> = {},
    percentHint: Nullish<NumPercentHint> = null,
  ) {
    for (const type of UNIT_TYPES) {
      this[type] = toPower(entries[type] ?? 0);
    }

    this.percentHint = percentHint;
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#TypeMap.copy}
   */
  public copy(): ImplTypeMap {
    return new TypeMap(this, this.percentHint);
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#TypeMap.equals}
   */
  public equals(type: ImplTypeMap): boolean {
    return (
      isSameInstance(type, this, TypeMap) &&
      this.percentHint === type.percentHint &&
      UNIT_TYPES.every((baseType) => this[baseType] === type[baseType])
    );
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#TypeMap.get}
   */
  public get(baseType: NumUnitType): number {
    return this[baseType];
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#TypeMap.has}
   */
  public has(): boolean {
    return true;
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#TypeMap.hasNonPercent}
   */
  public hasNonPercent(): boolean {
    return UNIT_TYPES_NO_PERCENT.some((baseType) => this[baseType] !== 0);
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#TypeMap.hasPercent}
   */
  public hasPercent(): boolean {
    return this[UNIT_TYPE.PercentType] !== 0;
  }

  public keys(): IterableIterator<NumUnitType> {
    return UNIT_TYPES.values();
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#TypeMap.set}
   */
  public set(baseType: NumUnitType, power: number): this {
    this[baseType] = toPower(power);

    return this;
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#TypeMap.setPercentHint}
   */
  public setPercentHint(hint: NumPercentHint): this {
    if (this.hasPercent()) {
      this[hint] = toPower(this[hint] + this[UNIT_TYPE.PercentType]);
      this[UNIT_TYPE.PercentType] = ZERO_POWER;
    }

    this.percentHint = hint;

    return this;
  }

  /**
   * The `TypeMap[Symbol.iterator]` method yields `[type, power]` pairs
   * in canonical base type order.
   *
   * @returns An iterable iterator over the base type entries.
   */
  public *[Symbol.iterator](): IterableIterator<[NumUnitType, number]> {
    for (const type of UNIT_TYPES) {
      yield [type, this[type]];
    }
  }
}
