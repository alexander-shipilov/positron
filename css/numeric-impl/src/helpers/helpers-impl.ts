import type { ImplNumeric } from "../@x/css-numeric-impl-types";

/**
 * The {@link HelpersImpl} type defines the minimal facade contract required
 * by {@link NumericHelpers}.
 *
 * @public
 */
export type HelpersImpl = Pick<ImplNumeric, "CSSUnitValue">;
