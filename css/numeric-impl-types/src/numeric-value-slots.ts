import type { TypeMap } from "./type-map";

/**
 * The {@link NumericValueSlots} interface represents the internal slots
 * shared by all {@link @positron/css-numeric-types#NumericValue} instances.
 *
 * @public
 */
export interface NumericValueSlots {
  /**
   * The {@link NumericValueSlots."type"} read-only property returns the
   * computed numeric type of the value.
   */
  readonly type: TypeMap;
}
