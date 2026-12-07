import type { Nominal } from "./nominal";

/**
 * The {@link ExcludeNominal} type constructs a new type by removing all
 * nominal meta-information from a given type `TType`. If the passed type
 * contains no such meta-information, it remains unchanged.
 *
 * @example
 * ```ts
 *  import type { ExcludeNominal, Nominal } from "@positron/utils";
 *
 *  type T1 = ExcludeNominal<Nominal<number>>;
 *  // number
 *
 *  type T2 = ExcludeNominal<Nominal<Nominal<string>>>;
 *  // string
 * ```
 *
 * @typeParam TType - The type to exclude nominal metadata from.
 *
 * @public
 */
export type ExcludeNominal<TType> =
  TType extends Nominal<infer Type> ? Type : TType;
