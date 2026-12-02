import type { Newable, Nullish } from "@positron/utils";

import type { ImplTypeMap } from "../@x/css-numeric-impl-types";
import type { NumPercentHint } from "../@x/css-numeric-types";

import type { TypeMapEntries } from "./type-map-entries";

/**
 * @public
 */
export type TypeMapClass = Newable<
  ImplTypeMap,
  [
    entries?: Readonly<Partial<TypeMapEntries>>,
    percentHint?: Nullish<NumPercentHint>,
  ]
>;
