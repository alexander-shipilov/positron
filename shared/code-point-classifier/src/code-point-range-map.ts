import type { CodePointRange } from "./code-point-range";

/**
 * The {@link CodePointRangeMap} type represents a read-only map associating
 * classification category names with their corresponding
 * {@link CodePointRange} definitions.
 *
 * @typeParam TKey - The union of classification category keys.
 *
 * @public
 */
export type CodePointRangeMap<TKey extends string> = ReadonlyMap<
  TKey,
  readonly CodePointRange[]
>;
