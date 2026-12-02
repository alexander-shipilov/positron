import type { NumUnit } from "../@x/css-numeric-types";
import type { CssUnitMatcher } from "../@x/css-utils";

import { PercentUnitMatcher } from "./percent-unit-matcher";
import { UNIT } from "./unit";

/**
 * @internal
 */
export const UnitsMatcher: CssUnitMatcher<NumUnit> = new PercentUnitMatcher(
  Object.values(UNIT),
);
