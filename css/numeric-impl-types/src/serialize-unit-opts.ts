import type { NumUnitValue } from "./@x/css-numeric-types";

/**
 * The {@link SerializeUnitOpts} interface defines range-clamping
 * serialization options for {@link @positron/css-numeric-types#UnitValue}
 * instances.
 *
 * @public
 */
export interface SerializeUnitOpts {
  /**
   * Optional upper bound for range-clamped serialization.
   */
  maximum?: NumUnitValue;

  /**
   * Optional lower bound for range-clamped serialization.
   */
  minimum?: NumUnitValue;
}
