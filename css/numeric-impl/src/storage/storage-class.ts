import type { Newable } from "@positron/utils";

import type { Storage } from "./storage";

/**
 * The {@link StorageClass} type represents a zero-argument constructor for a
 * {@link Storage} instance.
 *
 * @typeParam TTarget - The object key type.
 *
 * @typeParam TInternals - The stored value type.
 *
 * @public
 */
export type StorageClass<TTarget extends object, TInternals> = Newable<
  Storage<TTarget, TInternals>,
  []
>;
