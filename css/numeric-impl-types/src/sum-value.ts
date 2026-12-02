import type { SumValueEntry } from "./sum-value-entry";

/**
 * The {@link SumValue} type represents a non-empty list of
 * {@link SumValueEntry} terms expressing a
 * {@link @positron/css-numeric-types#NumericValue} in canonical sum form.
 *
 * @remarks
 * Implements the CSS Typed OM `sum value` object:
 *
 * {@link https://www.w3.org/TR/css-typed-om-1/#cssnumericvalue-sum-value}
 *
 * @privateRemarks
 * A sum value is always a non-empty list.
 *
 * @public
 */
export type SumValue = readonly [SumValueEntry, ...SumValueEntry[]];
