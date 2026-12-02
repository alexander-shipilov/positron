import type { UnitMap } from "./unit-map";

/**
 * The {@link SumValueEntry} interface represents a single term in a
 * {@link SumValue}, pairing a numeric value with a map of unit exponents.
 *
 * @remarks
 * Implements the CSS Typed OM `sum value` entry object:
 *
 * {@link https://www.w3.org/TR/css-typed-om-1/#cssnumericvalue-sum-value}
 *
 * @privateRemarks
 * For clarification purposes {@link SumValueEntry} is an object
 * rather than a tuple.
 *
 * @public
 */
export interface SumValueEntry {
  /**
   * The {@link SumValueEntry.units} read-only property returns the unit
   * exponent map for this sum term.
   */
  readonly units: UnitMap;

  /**
   * The {@link SumValueEntry.value} read-only property returns the
   * numeric coefficient of this sum term.
   */
  readonly value: number;
}
