/**
 * The {@link Predicate} type represents a predicate function that determines
 * whether a value of type `TValue` satisfies a condition.
 *
 * @typeParam TValue - The input value type.
 *
 * @public
 */
export type Predicate<TValue> = (value: TValue) => boolean;
