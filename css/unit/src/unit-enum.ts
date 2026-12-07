/**
 * The {@link UnitEnum} type maps capitalized CSS unit names to their
 * corresponding lowercase unit identifier literals.
 *
 * @typeParam TUnit - The union of CSS unit identifiers.
 *
 * @public
 */
export type UnitEnum<TUnit extends Lowercase<string>> = {
  readonly [Key in TUnit as Capitalize<Key>]: Key;
};
