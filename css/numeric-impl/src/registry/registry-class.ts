import type { NumericPartClass } from "../part/numeric-part-class";

import type { Registry } from "./registry";
import type { RegistryImpl } from "./registry-impl";
import type { RegistryOpts } from "./registry-opts";

/**
 * The {@link RegistryClass} type represents a constructor for a
 * {@link Registry} segment bound to {@link RegistryImpl}.
 *
 * @public
 */
export type RegistryClass = NumericPartClass<
  Registry,
  RegistryImpl,
  [opts: RegistryOpts]
>;
