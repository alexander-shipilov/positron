import type { UnitMapClass } from "../unit-map/unit-map-class";

/**
 * The {@link ConverterOpts} interface defines configuration options passed to
 * a {@link ConverterClass} constructor.
 *
 * @public
 */
export interface ConverterOpts {
  /**
   * The {@link ConverterOpts.UnitMap} read-only property specifies the
   * constructor for unit exponent maps used during sum-value reduction.
   */
  UnitMap: UnitMapClass;
}
