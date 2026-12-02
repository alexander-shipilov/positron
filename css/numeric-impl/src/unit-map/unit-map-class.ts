import type { Newable } from "@positron/utils";

import type { ImplUnitMap } from "../@x/css-numeric-impl-types";
import type { NumUnit } from "../@x/css-numeric-types";

/**
 * The {@link UnitMapClass} type represents a constructor for an internal
 * {@link @positron/css-numeric-impl-types#UnitMap} instance.
 *
 * @public
 */
export type UnitMapClass = Newable<
  ImplUnitMap,
  [entries?: Iterable<readonly [NumUnit, number]> | null]
>;
