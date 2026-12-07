/**
 * The {@link IsNever} type constructs a boolean literal type which equals
 * `true` if the passed `TType` is `never` and `false` otherwise.
 *
 * @typeParam TType - The type to check.
 *
 * @public
 */
export type IsNever<TType> = [TType] extends [never] ? true : false;
