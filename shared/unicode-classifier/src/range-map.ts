import type { Range } from "./range";

/**
 * The {@link RangeMap} type represents a read-only map associating
 * classification category names with their corresponding
 * {@link Range} definitions.
 *
 * @typeParam TKey - The union of classification category keys.
 *
 * @public
 */
export type RangeMap<TKey extends string> = ReadonlyMap<TKey, readonly Range[]>;
