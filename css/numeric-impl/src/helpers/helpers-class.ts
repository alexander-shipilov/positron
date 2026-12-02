import type { Newable } from "@positron/utils";

import type { NumNumericHelpers } from "../@x/css-numeric-types";

import type { HelpersImpl } from "./helpers-impl";

/**
 * The {@link HelpersClass} type represents a constructor for a
 * `CSS.<unit>(value)` helper factory bound to {@link HelpersImpl}.
 *
 * @public
 */
export type HelpersClass = Newable<NumNumericHelpers, [impl: HelpersImpl]>;
