/**
 * The {@link ClassifierMasks} type represents a mapping from classification
 * category keys to their assigned single-bit integer masks.
 *
 * @typeParam TKey - The union of classification category keys.
 *
 * @public
 */
export type ClassifierMasks<TKey extends string> = {
  readonly [Key in TKey]: number;
};
