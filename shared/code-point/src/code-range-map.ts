import type { CodeRange } from "./code-range";

/**
 * The {@link CodeRangeMap} type represents a read-only map associating
 * classification category names with their corresponding {@link CodeRange}
 * definitions.
 *
 * @typeParam TKey - The union of classification category keys.
 *
 * @public
 */
export type CodeRangeMap<TKey extends string> = ReadonlyMap<
  TKey,
  readonly CodeRange[]
>;
