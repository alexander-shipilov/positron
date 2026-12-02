import type { Nullish } from "@positron/utils";

import type { NumUnit } from "../@x/css-numeric-types";
import { CssGenericUnitMatcher } from "../@x/css-utils";

import { PERCENT } from "./percent";
import { UNIT } from "./unit";

export class PercentUnitMatcher extends CssGenericUnitMatcher<NumUnit> {
  /**
   * @param unitLike -
   */
  public override toUnit(unitLike: string): Nullish<NumUnit> {
    return super.toUnit(unitLike === PERCENT ? UNIT.Percent : unitLike);
  }
}
