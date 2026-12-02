import type { PercentUnitType } from "./unit-type/percent-unit-type";
import type { UnitType } from "./unit-type/unit-type";

/**
 * The {@link PercentHint} type represents a type of the
 * {@link NumericType.percentHint} property. According to the W3C
 * specification this is a base type other than "percent".
 *
 * @public
 */
export type PercentHint = Exclude<UnitType, PercentUnitType>;
