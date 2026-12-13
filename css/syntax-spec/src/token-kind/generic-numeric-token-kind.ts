import type { FloatDimensionTokenKind } from "./float-dimension-token-kind";
import type { FloatNumberTokenKind } from "./float-number-token-kind";
import type { IntegerDimensionTokenKind } from "./integer-dimension-token-kind";
import type { IntegerNumberTokenKind } from "./integer-number-token-kind";

/**
 * The {@link GenericNumericTokenKind} type represents the union of numeric
 * token discriminants ({@link FloatNumberTokenKind},
 * {@link IntegerNumberTokenKind}, {@link FloatDimensionTokenKind}, or
 * {@link IntegerDimensionTokenKind}).
 *
 * @public
 */
export type GenericNumericTokenKind =
  | FloatDimensionTokenKind
  | FloatNumberTokenKind
  | IntegerDimensionTokenKind
  | IntegerNumberTokenKind;
