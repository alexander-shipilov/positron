import type { CodePoint } from "@positron/unicode";

/**
 * The {@link DimensionUnit} type represents a non-empty sequence of
 * {@link @positron/unicode#CodePoint} values forming the unit of a
 * {@link DimensionToken}.
 *
 * @public
 */
export type DimensionUnit = readonly [CodePoint, ...CodePoint[]];
