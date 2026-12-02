import type { ImplNumeric } from "../@x/css-numeric-impl-types";

/**
 * The {@link Parser} type defines CSS string parsing operations for numeric
 * values.
 *
 * @public
 */
export type Parser = Pick<ImplNumeric, "parse">;
