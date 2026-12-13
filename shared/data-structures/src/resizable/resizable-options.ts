import type { OrderComparator } from "../order/order-comparator";
import type { Size } from "../sized/size";
import type { Sized } from "../sized/sized";

/**
 * The {@link ResizableOptions} type represents the configuration required to
 * validate and bound a resizable object over `TSize`.
 *
 * @typeParam TSize - The non-optional size value type.
 *
 * @public
 */
export interface ResizableOptions<TSize extends Size> extends Sized<TSize> {
  /**
   * The {@link ResizableOptions.comparator} read-only property defines the
   * partial order (`v1 >= v2`) used against `maxSize`.
   */
  readonly comparator: OrderComparator<TSize>;

  /**
   * The {@link ResizableOptions.isValid} read-only property validates
   * candidate size values.
   */
  readonly isValid: (value: TSize) => boolean;
}
