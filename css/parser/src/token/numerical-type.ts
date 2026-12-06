/**
 * The {@link NumericalType} type represents the numeric type flag literals of
 * a {@link NumberToken} or {@link DimensionToken}.
 *
 * @public
 */
export type NumericalType = "integer" | "number";

/**
 * The {@link NUMERICAL_TYPE} constant defines frozen numeric type flag
 * literals for {@link NumberToken} and {@link DimensionToken}.
 *
 * @public
 */
export const NUMERICAL_TYPE = Object.freeze({
  Integer: "integer",
  Number: "number",
} as const satisfies { [K in NumericalType as Capitalize<K>]: K });
