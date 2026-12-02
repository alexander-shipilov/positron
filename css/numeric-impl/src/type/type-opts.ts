import type { TypeMapClass } from "../type-map/type-map-class";

/**
 * The {@link TypeOpts} interface defines configuration options passed to a
 * {@link TypeClass} constructor.
 *
 * @public
 */
export interface TypeOpts {
  /**
   * The {@link TypeOpts.TypeMap} read-only property specifies the
   * constructor for internal numeric type maps.
   */
  readonly TypeMap: TypeMapClass;
}
