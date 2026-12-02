import type { Newable, Nullish } from "@positron/utils";

import type { ImplTypeMap } from "../@x/css-numeric-impl-types";
import type { NumPercentHint } from "../@x/css-numeric-types";

import type { TypeMapEntries } from "./type-map-entries";

/**
 * The {@link TypeMapClass} type represents a constructor for an internal
 * {@link @positron/css-numeric-impl-types#TypeMap} instance.
 *
 * @public
 */
export type TypeMapClass = Newable<
  ImplTypeMap,
  [
    entries?: Readonly<Partial<TypeMapEntries>>,
    percentHint?: Nullish<NumPercentHint>,
  ]
>;
