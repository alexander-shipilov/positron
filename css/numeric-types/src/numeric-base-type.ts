import type { UnitType } from "./unit-type/unit-type";

/**
 * The {@link NumericBaseType} type represents a union of possible numeric base
 * unit types.
 *
 * @privateRemarks
 * This type has been added for compatibility with the W3C Type OM
 * specification.Use {@link UnitType} instead.
 *
 * @public
 */
export type NumericBaseType = UnitType;
