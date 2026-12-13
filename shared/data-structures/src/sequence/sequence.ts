import type { SequenceGenerator } from "./sequence-generator";

/**
 * The {@link Sequence} type represents a zero-argument stateful function that
 * yields the next value in a sequence on each invocation.
 *
 * @typeParam TValue - The type of values yielded by the sequence.
 *
 * @returns The next value in the sequence.
 *
 * @public
 */
export type Sequence<TValue> = () => TValue;

/**
 * The {@link sequence} function creates a stateful {@link Sequence} starting
 * from `initial` and advancing on each call via `generator`.
 *
 * @typeParam TValue - The type of values produced by the sequence.
 *
 * @param initial - The initial seed value of the sequence.
 *
 * @param generator - The step function computing each subsequent value.
 *
 * @returns A stateful {@link Sequence} function.
 *
 * @public
 */
export function sequence<TValue>(
  initial: TValue,
  generator: SequenceGenerator<TValue>,
): Sequence<TValue> {
  let value: TValue = initial;

  return () => (value = generator(value));
}
