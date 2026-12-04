/**
 * The {@link UnitTypeEnum} type maps capitalized CSS unit names to their
 * corresponding lowercase unit identifier literals.
 *
 * @typeParam TUnit - The union of built-in CSS unit identifiers.
 *
 * @public
 */
export type UnitTypeEnum<TType extends Lowercase<string>> = {
  readonly [Key in TType as `${Capitalize<Key>}Type`]: Key;
};
