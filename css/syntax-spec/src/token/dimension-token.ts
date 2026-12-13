import type { FloatDimensionToken } from "./float-dimension-token";
import type { IntegerDimensionToken } from "./integer-dimension-token";

/**
 * The {@link DimensionToken} type represents the union of
 * {@link FloatDimensionToken} and {@link IntegerDimensionToken}.
 *
 * @public
 */
export type DimensionToken = FloatDimensionToken | IntegerDimensionToken;
