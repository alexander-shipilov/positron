import type { ImplNumericValueSlots } from "../@x/css-numeric-impl-types";
import type { NumNumericValue } from "../@x/css-numeric-types";
import type { StorageClass } from "../storage/storage-class";

/**
 * The {@link RegistryOpts} interface defines configuration options passed to
 * a {@link RegistryClass} constructor.
 *
 * @public
 */
export interface RegistryOpts {
  /**
   * The {@link RegistryOpts.Storage} read-only property specifies the
   * constructor for the `WeakMap`-backed internal slot storage.
   */
  readonly Storage: StorageClass<NumNumericValue, ImplNumericValueSlots>;
}
