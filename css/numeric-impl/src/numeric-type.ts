import { assertNonNullish, error, lowercase, never } from "@positron/utils";

import type { ImplTypeMap, ImplUnitMap } from "./@x/css-numeric-impl-types";
import type { TypeMapClass } from "./type-map/type-map-class";
import type { TypeMapEntries } from "./type-map/type-map-entries";
import type { Type } from "./type/type";
import type { TypeOpts } from "./type/type-opts";
import { UNIT } from "./shared/unit";
import { UNIT_TYPES_NO_PERCENT } from "./shared/unit-types-no-percent";
import { Units } from "./shared/units";

/**
 * The {@link Type} abstract class implements type algebra
 * operations for CSS Typed OM numeric values.
 *
 * @public
 */
export class NumericType implements Type {
  /**
   * The {@link Numeric.Parser} read-only property holds the CSS numeric
   * string parsing strategy.
   */
  protected readonly TypeMap: TypeMapClass;

  /**
   * @param opts -
   */
  public constructor(opts: TypeOpts) {
    this.TypeMap = opts.TypeMap;
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.addNumericTypes}
   */
  public addNumericTypes(
    type1: ImplTypeMap,
    ...types: ImplTypeMap[]
  ): ImplTypeMap {
    // eslint-disable-next-line complexity
    return types.reduce((type1: ImplTypeMap, type2: ImplTypeMap) => {
      // `type1` is already a fresh copy that acts as `finalType`
      type2 = type2.copy();

      this.alignPercentHints(type1, type2);

      if (type1.equals(type2)) {
        return type1;
      }

      if (
        (type1.hasPercent() || type2.hasPercent()) &&
        (type1.hasNonPercent() || type2.hasNonPercent())
      ) {
        for (const hint of UNIT_TYPES_NO_PERCENT) {
          const temp1 = type1.copy().setPercentHint(hint);
          const temp2 = type2.copy().setPercentHint(hint);

          if (temp1.equals(temp2)) {
            return temp1;
          }
        }
      }

      return never(error("Incompatible types", TypeError));
    }, type1.copy());
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.createNumericTypeFromUnit}
   */
  public createNumericTypeFromUnit(
    unitLike: string,
    power: number = 1,
  ): ImplTypeMap {
    const unit = lowercase(unitLike);

    let typeMap: ImplTypeMap;

    if (unit === UNIT.Number) {
      typeMap = new this.TypeMap();
    } else {
      const unitType = Units.getUnitType(unit);

      typeMap =
        unitType == null
          ? never(error("Invalid unit", TypeError))
          : new this.TypeMap({ [unitType]: power });
    }

    return typeMap;
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.createNumericTypeFromUnitMap}
   */
  public createNumericTypeFromUnitMap(unitMap: ImplUnitMap): ImplTypeMap {
    let result: ImplTypeMap | null = null;

    for (const [unit, power] of unitMap) {
      const type = this.createNumericTypeFromUnit(unit, power);

      result = result === null ? type : this.mulNumericTypes(result, type);
    }

    return assertNonNullish(result, () =>
      error("Unable to create a type from an empty unit map", TypeError),
    );
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.invNumericType}
   */
  public invNumericType(type: ImplTypeMap): ImplTypeMap {
    const entries: TypeMapEntries = {};

    for (const [baseType, power] of type) {
      entries[baseType] = -power;
    }

    return new this.TypeMap(entries, type.percentHint);
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.mulNumericTypes}
   */
  public mulNumericTypes(
    type: ImplTypeMap,
    ...types: ImplTypeMap[]
  ): ImplTypeMap {
    return types.reduce((type1, type2) => {
      // `type1` is already a fresh copy that acts as `finalType`
      type2 = type2.copy();

      this.alignPercentHints(type1, type2);

      for (const [baseType, power] of type2) {
        type1.set(baseType, type1.get(baseType) + power);
      }

      return type1;
    }, type.copy());
  }

  /**
   * The {@link NumericType.alignPercentHints} method aligns the percent
   * hints of `type1` and `type2` in place when one type carries a hint and the
   * other does not.
   *
   * @param type1 - The first numeric type to equalize.
   *
   * @param type2 - The second numeric type to equalize.
   *
   * @throws `TypeError` If both types have different non-null percent hints.
   */
  protected alignPercentHints(type1: ImplTypeMap, type2: ImplTypeMap): void {
    const { percentHint: hint1 } = type1;
    const { percentHint: hint2 } = type2;

    if (hint1 !== null && hint2 === null) {
      type2.setPercentHint(hint1);
    } else if (hint1 === null && hint2 !== null) {
      type1.setPercentHint(hint2);
    } else if (hint1 !== hint2) {
      never(error("Incompatible types", TypeError));
    }
  }
}
