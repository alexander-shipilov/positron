/**
 * The {@link CodePointFlags} type represents a mapping from classification
 * category keys to their assigned single-bit integer masks.
 *
 * @typeParam TKey - The union of classification category keys.
 *
 * @public
 */
export type CodePointFlags<TKey extends string> = { [Key in TKey]: number };
