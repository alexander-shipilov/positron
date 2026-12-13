import type { ClassifierRange } from "./classifier-range";

/**
 * The {@link ClassifierRangeMap} type represents a read-only map associating
 * classification category names with their corresponding
 * {@link ClassifierRange} definitions.
 *
 * @typeParam TKey - The union of classification category keys.
 *
 * @public
 */
export type ClassifierRangeMap<TKey extends string> = ReadonlyMap<
  TKey,
  readonly ClassifierRange[]
>;
