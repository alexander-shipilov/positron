import type { Newable } from "@positron/utils";

import type { ImplUnitMap } from "../@x/css-numeric-impl-types";
import type { NumUnit } from "../@x/css-numeric-types";

/**
 * @public
 */
export type UnitMapClass = Newable<
  ImplUnitMap,
  [entries?: Iterable<readonly [NumUnit, number]> | null]
>;
