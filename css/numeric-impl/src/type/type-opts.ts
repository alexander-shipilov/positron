import type { TypeMapClass } from "../type-map/type-map-class";

/**
 * @public
 */
export interface TypeOpts {
  /**
   * The {@link TypeOpts.TypeMap} read-only property specifies the
   * constructor for internal numeric type maps.
   */
  readonly TypeMap: TypeMapClass;
}
