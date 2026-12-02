import type { Newable } from "@positron/utils";

import type { Storage } from "./storage";

/**
 * @public
 */
export type StorageClass<TTarget extends object, TInternals> = Newable<
  Storage<TTarget, TInternals>,
  []
>;
