import type { FloatDimensionTokenKind } from "./float-dimension-token-kind";
import type { IntegerDimensionTokenKind } from "./integer-dimension-token-kind";

/**
 * The {@link DimensionTokenKind} type represents the union of dimension token
 * discriminants ({@link FloatDimensionTokenKind} or
 * {@link IntegerDimensionTokenKind}).
 *
 * @public
 */
export type DimensionTokenKind =
  FloatDimensionTokenKind | IntegerDimensionTokenKind;
