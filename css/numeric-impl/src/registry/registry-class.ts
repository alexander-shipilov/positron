import type { NumericPartClass } from "../part/numeric-part-class";

import type { Registry } from "./registry";
import type { RegistryImpl } from "./registry-impl";
import type { RegistryOpts } from "./registry-opts";

/**
 * @public
 */
export type RegistryClass = NumericPartClass<
  Registry,
  RegistryImpl,
  [opts: RegistryOpts]
>;
