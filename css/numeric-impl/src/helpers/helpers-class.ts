import type { Newable } from "@positron/utils";

import type { NumNumericHelpers } from "../@x/css-numeric-types";

import type { HelpersImpl } from "./helpers-impl";

/**
 * @public
 */
export type HelpersClass = Newable<NumNumericHelpers, [impl: HelpersImpl]>;
